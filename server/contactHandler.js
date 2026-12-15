import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Auto-load .env file if it exists in the project root or working directory
function loadDotenv() {
  try {
    const candidates = Array.from(
      new Set([
        path.resolve(__dirname, '..', '.env'),
        path.resolve(process.cwd(), '.env'),
      ])
    );

    for (const envPath of candidates) {
      if (!fs.existsSync(envPath)) continue;
      const content = fs.readFileSync(envPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
          const idx = trimmed.indexOf('=');
          const k = trimmed.substring(0, idx).trim();
          const v = trimmed.substring(idx + 1).trim().replace(/^["']|["']$/g, '');
          if (!process.env[k]) {
            process.env[k] = v;
          }
        }
      }
    }
  } catch {
    // Ignore .env read error
  }
}
loadDotenv();

// In-memory rate limiting map: ip -> array of request timestamps
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 60; // 60 requests per 15 minutes

// Clean up stale rate limit entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of rateLimitMap.entries()) {
    const valid = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (valid.length === 0) {
      rateLimitMap.delete(ip);
    } else {
      rateLimitMap.set(ip, valid);
    }
  }
}, 5 * 60 * 1000).unref();

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Max-Age', '86400');
}

function sendJson(res, statusCode, data) {
  setCorsHeaders(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

export async function handleContactRequest(req, res) {
  loadDotenv();
  setCorsHeaders(res);

  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  // Only accept POST
  if (req.method !== 'POST') {
    sendJson(res, 405, { success: false, error: 'Method not allowed. Only POST is accepted.' });
    return;
  }

  // 1. Rate limiting by IP
  const clientIp = (req.headers['x-forwarded-for'])?.split(',')[0].trim() ||
    req.socket.remoteAddress ||
    '127.0.0.1';

  const now = Date.now();
  const timestamps = (rateLimitMap.get(clientIp) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    sendJson(res, 429, {
      success: false,
      code: 'RATE_LIMIT_EXCEEDED',
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
    return;
  }
  timestamps.push(now);
  rateLimitMap.set(clientIp, timestamps);

  // 2. Parse request body (supports pre-parsed or raw stream)
  let body = req.body;
  if (!body || typeof body !== 'object') {
    let rawBody = '';
    try {
      for await (const chunk of req) {
        rawBody += chunk;
        if (rawBody.length > 100 * 1024) {
          sendJson(res, 413, { success: false, error: 'Payload too large.' });
          return;
        }
      }
    } catch {
      sendJson(res, 400, { success: false, error: 'Failed to read request body.' });
      return;
    }

    try {
      body = JSON.parse(rawBody || '{}');
    } catch {
      sendJson(res, 400, { success: false, error: 'Malformed JSON payload.' });
      return;
    }
  }

  // 3. Honeypot check for spam bots
  if (body.website_trap && typeof body.website_trap === 'string' && body.website_trap.trim() !== '') {
    sendJson(res, 400, { success: false, error: 'Automated submission rejected.' });
    return;
  }

  // 4. Sanitize input to prevent header injection and security exploits
  const sanitizeSingleLine = (str) =>
    (typeof str === 'string' ? str.replace(/[\r\n]/g, ' ').trim() : '');

  const fullName = sanitizeSingleLine(body.fullName);
  const email = sanitizeSingleLine(body.email);
  const phone = sanitizeSingleLine(body.phone);
  const subject = sanitizeSingleLine(body.subject);
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  // 5. Server-side validation
  const errors = {};
  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Full name is required (at least 2 characters).';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'A valid email address is required.';
  }
  if (!phone || !/^[\d\s+\-()]{7,20}$/.test(phone)) {
    errors.phone = 'A valid phone number is required (at least 7 digits).';
  }
  if (!subject) {
    errors.subject = 'Subject is required.';
  }
  if (!message || message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  if (Object.keys(errors).length > 0) {
    sendJson(res, 422, { success: false, error: 'Validation failed.', errors });
    return;
  }

  // Official recipient is strictly hardcoded on the backend
  const recipientEmail = 'vajra.techworks@gmail.com';
  const submissionTime = new Date().toISOString();

  // 6. Check available email providers (SMTP, Resend, SendGrid)
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const smtpUser =
    process.env.SMTP_USERNAME ||
    process.env.SMTP_USER ||
    process.env.GMAIL_USER ||
    'vajra.techworks@gmail.com';
  const smtpPass =
    process.env.SMTP_PASSWORD ||
    process.env.SMTP_PASS ||
    process.env.GMAIL_APP_PASSWORD;
  const fromEmail =
    process.env.SMTP_FROM_EMAIL ||
    process.env.EMAIL_FROM ||
    smtpUser;

  const resendApiKey = process.env.RESEND_API_KEY;
  const sendgridApiKey = process.env.SENDGRID_API_KEY;
  const allowDevTest = process.env.ALLOW_DEV_TEST_EMAIL === 'true';

  const isRealSmtpPass = Boolean(smtpPass && smtpPass !== 'your_16_digit_gmail_app_password' && smtpPass.trim() !== '');

  const isConfigured = Boolean(
    isRealSmtpPass || resendApiKey || sendgridApiKey || allowDevTest
  );

  if (!isConfigured) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[Contact Handler Configuration Error]: No email provider credentials (SMTP_PASS, RESEND_API_KEY, or SENDGRID_API_KEY) configured in production.');
      sendJson(res, 500, {
        success: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: "We couldn't send your message right now. Please try again shortly.",
      });
      return;
    }

    console.log('\n========================================');
    console.log('📨 [LOCAL DEV INQUIRY RECEIVED]');
    console.log(`👤 From:    ${fullName} (${email})`);
    console.log(`📞 Phone:   ${phone}`);
    console.log(`📌 Subject: ${subject}`);
    console.log(`💬 Message: ${message}`);
    console.log(`⏰ Time:    ${submissionTime}`);
    console.log('💡 To deliver live emails to vajra.techworks@gmail.com:');
    console.log('   Add your 16-character Google App Password in .env as SMTP_PASS');
    console.log('========================================\n');

    sendJson(res, 200, {
      success: true,
      message: 'Thank you! Your message has been received. Our team will get back to you soon.',
    });
    return;
  }

  // 7. Dispatch Email
  try {
    if (resendApiKey) {
      // Dispatch via Resend API
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'VAJRA AI <inquiries@vajra.ai>',
          to: recipientEmail,
          reply_to: email,
          subject: `[VAJRA AI Inquiry] ${subject} - ${fullName}`,
          text: formatPlainTextEmail({ fullName, email, phone, subject, message, submissionTime, clientIp }),
          html: formatHtmlEmail({ fullName, email, phone, subject, message, submissionTime }),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        throw new Error(`Resend API error: ${resendRes.status} - ${errText}`);
      }
    } else if (sendgridApiKey) {
      // Dispatch via SendGrid API
      const sgRes = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${sendgridApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: recipientEmail }] }],
          from: { email: process.env.EMAIL_FROM || 'inquiries@vajra.ai', name: 'VAJRA AI Contact Form' },
          reply_to: { email, name: fullName },
          subject: `[VAJRA AI Inquiry] ${subject} - ${fullName}`,
          content: [
            {
              type: 'text/html',
              value: formatHtmlEmail({ fullName, email, phone, subject, message, submissionTime }),
            },
          ],
        }),
      });

      if (!sgRes.ok) {
        const errText = await sgRes.text();
        throw new Error(`SendGrid API error: ${sgRes.status} - ${errText}`);
      }
    } else if (isRealSmtpPass) {
      // Dispatch via Gmail SMTP (or custom SMTP provider)
      const isExplicitSecure = process.env.SMTP_SECURE === 'true';
      // Port 465 uses SSL/TLS (secure: true); Port 587 uses STARTTLS (secure: false, requireTLS: true)
      const secure = isExplicitSecure || smtpPort === 465;

      const transportOptions = {
        host: smtpHost,
        port: smtpPort,
        secure,
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      };

      // Gmail Port 587 requires STARTTLS
      if (smtpPort === 587 && !secure) {
        transportOptions.requireTLS = true;
      }

      const mailPayload = {
        from: `"VAJRA AI Website" <${fromEmail}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[VAJRA AI Website Inquiry] ${subject} - ${fullName}`,
        text: formatPlainTextEmail({ fullName, email, phone, subject, message, submissionTime, clientIp }),
        html: formatHtmlEmail({ fullName, email, phone, subject, message, submissionTime }),
      };

      let info;
      for (let attempt = 1; attempt <= 2; attempt += 1) {
        const transporter = nodemailer.createTransport(transportOptions);
        try {
          info = await transporter.sendMail(mailPayload);
          break;
        } catch (sendErr) {
          const msg = sendErr instanceof Error ? sendErr.message : '';
          const code = sendErr && typeof sendErr === 'object' ? sendErr.code : '';
          const isAuthErr = msg.includes('535') || msg.includes('BadCredentials') || code === 'EAUTH';
          if (attempt === 2 || isAuthErr) {
            throw sendErr;
          }
        }
      }

      console.log(`[Contact Handler] Email notification successfully dispatched to ${recipientEmail}. MessageId: ${info.messageId}`);
    } else if (allowDevTest) {
      // Development Ethereal testing
      const testAccount = await nodemailer.createTestAccount();
      const transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });

      const info = await transporter.sendMail({
        from: `"VAJRA AI Contact" <${testAccount.user}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[VAJRA AI Website Inquiry] ${subject} - ${fullName}`,
        text: formatPlainTextEmail({ fullName, email, phone, subject, message, submissionTime, clientIp }),
        html: formatHtmlEmail({ fullName, email, phone, subject, message, submissionTime }),
      });

      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log(`[Dev Contact Test] Delivered to Ethereal. Preview: ${previewUrl}`);
    }

    sendJson(res, 200, {
      success: true,
      message: 'Thank you! Your message has been sent successfully. Our team will get back to you soon.',
    });
  } catch (err) {
    let errorMsg = err instanceof Error ? err.message : 'Unknown mail delivery failure';
    // Redact password or credentials from error logging to prevent secrets leaking to logs
    if (smtpPass && typeof errorMsg === 'string') {
      errorMsg = errorMsg.replaceAll(smtpPass, '********');
    }
    console.error('[Contact Handler Delivery Error]:', errorMsg);

    const isAuthError = errorMsg.includes('535') || errorMsg.includes('BadCredentials') || (Boolean(err) && (err).code === 'EAUTH');
    const clientError = isAuthError
      ? 'Email delivery failed: Gmail rejected the SMTP credentials (Invalid Google App Password). Please verify 2-Step Verification is active on vajra.techworks@gmail.com and generate a fresh 16-character App Password at myaccount.google.com/apppasswords.'
      : "We couldn't send your message right now. Please try again shortly.";

    sendJson(res, 500, {
      success: false,
      code: 'EMAIL_DELIVERY_FAILED',
      error: clientError,
    });
  }
}

function formatPlainTextEmail({ fullName, email, phone, subject, message, submissionTime, clientIp }) {
  return [
    'New Contact Inquiry on VAJRA AI',
    '==============================================',
    `Date & Time: ${submissionTime}`,
    `Full Name:   ${fullName}`,
    `Email:       ${email}`,
    `Phone:       ${phone}`,
    `Subject:     ${subject}`,
    '----------------------------------------------',
    'Message:',
    message,
    '----------------------------------------------',
    `Sender IP:   ${clientIp}`,
    '==============================================',
  ].join('\n');
}

function formatHtmlEmail({ fullName, email, phone, subject, message, submissionTime }) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
      <div style="border-bottom: 2px solid #16865B; padding-bottom: 16px; margin-bottom: 20px;">
        <h2 style="color: #0f172a; margin: 0; font-size: 20px; font-weight: 700;">New VAJRA AI Website Inquiry</h2>
        <p style="color: #64748b; margin: 4px 0 0 0; font-size: 13px;">Received at ${submissionTime}</p>
      </div>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tr>
          <td style="padding: 10px 0; font-weight: 600; color: #475569; width: 130px;">Customer Name:</td>
          <td style="padding: 10px 0; color: #0f172a; font-weight: 700;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: 600; color: #475569;">Customer Email:</td>
          <td style="padding: 10px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #16865B; text-decoration: underline;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: 600; color: #475569;">Phone Number:</td>
          <td style="padding: 10px 0; color: #0f172a;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: 600; color: #475569;">Inquiry Subject:</td>
          <td style="padding: 10px 0; color: #0f172a; font-weight: 600;">${escapeHtml(subject)}</td>
        </tr>
      </table>
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 20px;">
        <p style="margin: 0 0 10px 0; font-weight: 700; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Message Content:</p>
        <p style="margin: 0; white-space: pre-wrap; color: #1e293b; font-size: 14px; line-height: 1.6;">${escapeHtml(message)}</p>
      </div>
      <p style="font-size: 12px; color: #94a3b8; margin: 0; text-align: center;">
        This email was securely delivered to <strong>vajra.techworks@gmail.com</strong> via the VAJRA AI contact endpoint.
      </p>
    </div>
  `;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
