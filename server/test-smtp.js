import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

// Auto-load .env
(function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
        const idx = trimmed.indexOf('=');
        const k = trimmed.substring(0, idx).trim();
        const v = trimmed.substring(idx + 1).trim().replace(/^["']|["']$/g, '');
        process.env[k] = v;
      }
    }
  }
})();

async function runTest() {
  console.log('--- VAJRA AI SMTP Diagnostics ---');
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USERNAME || process.env.SMTP_USER || 'vajra.techworks@gmail.com';
  const pass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM_EMAIL || user;
  const to = process.env.CONTACT_RECEIVER_EMAIL || 'vajra.techworks@gmail.com';

  console.log(`Host:             ${host}`);
  console.log(`Port:             ${port}`);
  console.log(`STARTTLS:         ${port === 587 && !secure ? 'Enabled (requireTLS: true)' : 'Standard'}`);
  console.log(`Username (From):  ${user}`);
  console.log(`Receiver (To):    ${to}`);
  console.log(`Password Present: ${pass ? 'YES (' + pass.length + ' chars)' : 'NO (EMPTY / MISSING)'}`);

  if (!pass) {
    console.error('\n[STATUS: MISSING CREDENTIALS]');
    console.error('SMTP_PASSWORD is empty in d:\\New folder\\.env.');
    console.error('Please enter your 16-character Google App Password in .env to enable email delivery.');
    process.exit(1);
  }

  const transportOptions = {
    host,
    port,
    secure,
    auth: { user, pass },
  };

  if (port === 587 && !secure) {
    transportOptions.requireTLS = true;
  }

  const transporter = nodemailer.createTransport(transportOptions);

  try {
    console.log('\nVerifying SMTP connection to Google servers...');
    await transporter.verify();
    console.log('✓ SMTP Connection & Authentication Successful!');

    console.log(`\nDispatching test inquiry email to ${to}...`);
    const info = await transporter.sendMail({
      from: `"VAJRA AI Website Test" <${from}>`,
      to,
      replyTo: 'test.customer@example.com',
      subject: '[VAJRA AI Test] Live Contact Form SMTP Verification',
      text: `This is a verification test email from VAJRA AI website.\nDelivered via smtp.gmail.com:587 with STARTTLS.\nTimestamp: ${new Date().toISOString()}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #16865B; border-radius: 8px;">
          <h2 style="color: #16865B;">VAJRA AI - SMTP Verification Successful</h2>
          <p>Your Gmail SMTP integration is fully configured and functioning.</p>
          <ul>
            <li><strong>Host:</strong> ${host}:${port} (STARTTLS)</li>
            <li><strong>From:</strong> ${from}</li>
            <li><strong>To:</strong> ${to}</li>
            <li><strong>Delivered At:</strong> ${new Date().toISOString()}</li>
          </ul>
        </div>
      `,
    });

    console.log(`✓ Email successfully accepted by Google SMTP! MessageId: ${info.messageId}`);
    console.log('\n[STATUS: VERIFIED & OPERATIONAL]');
  } catch (err) {
    let msg = err instanceof Error ? err.message : String(err);
    if (pass) {
      msg = msg.replaceAll(pass, '********');
    }
    console.error('\n✗ SMTP Verification Failed:', msg);
    process.exit(1);
  }
}

runTest();
