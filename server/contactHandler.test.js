import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { handleContactRequest } from './contactHandler.js';

function createMockReq({ method = 'POST', body, rawBody, headers = {} }) {
  const payload = rawBody !== undefined ? rawBody : body !== undefined ? JSON.stringify(body) : '';
  const stream = Readable.from(payload ? [Buffer.from(payload, 'utf8')] : []);
  stream.method = method;
  stream.headers = { 'x-forwarded-for': '203.0.113.10', ...headers };
  stream.socket = { remoteAddress: '127.0.0.1' };
  return stream;
}

function createMockRes() {
  const headers = {};
  let body = '';
  return {
    statusCode: 200,
    headersSent: false,
    setHeader(name, value) {
      headers[name.toLowerCase()] = value;
    },
    getHeader(name) {
      return headers[name.toLowerCase()];
    },
    end(chunk = '') {
      this.headersSent = true;
      body += chunk;
    },
    json() {
      return JSON.parse(body || '{}');
    },
  };
}

function withEnv(overrides, fn) {
  const saved = {};
  const keys = new Set([
    ...Object.keys(overrides),
    'NODE_ENV',
    'SMTP_PASS',
    'SMTP_PASSWORD',
    'GMAIL_APP_PASSWORD',
    'RESEND_API_KEY',
    'SENDGRID_API_KEY',
    'ALLOW_DEV_TEST_EMAIL',
  ]);
  for (const key of keys) {
    saved[key] = process.env[key];
  }
  for (const [key, val] of Object.entries(overrides)) {
    if (val === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = val;
    }
  }
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const [key, val] of Object.entries(saved)) {
        if (val === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = val;
        }
      }
    });
}

const validPayload = {
  fullName: 'Jordan Vance',
  email: 'jordan@example.com',
  phone: '+1 555 234 5678',
  subject: 'Enterprise Multi-Location Pilot',
  message: 'We would like to deploy 25 QR standees across our locations.',
};

test('OPTIONS preflight returns 204 with CORS headers', async () => {
  const req = createMockReq({ method: 'OPTIONS' });
  const res = createMockRes();
  await handleContactRequest(req, res);
  assert.equal(res.statusCode, 204);
  assert.equal(res.getHeader('access-control-allow-origin'), '*');
});

test('Unsupported HTTP method (GET) returns 405', async () => {
  const req = createMockReq({ method: 'GET' });
  const res = createMockRes();
  await handleContactRequest(req, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.json().success, false);
});

test('Malformed JSON payload returns 400', async () => {
  const req = createMockReq({ method: 'POST', rawBody: '{invalid-json' });
  const res = createMockRes();
  await handleContactRequest(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().success, false);
});

test('Invalid contact fields return 422 with field errors', async () => {
  const req = createMockReq({
    method: 'POST',
    body: {
      fullName: 'A',
      email: 'not-an-email',
      phone: '123',
      subject: '',
      message: 'short',
    },
  });
  const res = createMockRes();
  await handleContactRequest(req, res);
  assert.equal(res.statusCode, 422);
  const data = res.json();
  assert.equal(data.success, false);
  assert.ok(data.errors.fullName);
  assert.ok(data.errors.email);
  assert.ok(data.errors.phone);
  assert.ok(data.errors.subject);
  assert.ok(data.errors.message);
});

test('Missing email credentials in production returns 500 and never returns success', async () => {
  await withEnv(
    {
      NODE_ENV: 'production',
      SMTP_PASS: '   ',
      SMTP_PASSWORD: '   ',
      GMAIL_APP_PASSWORD: '   ',
      RESEND_API_KEY: undefined,
      SENDGRID_API_KEY: undefined,
      ALLOW_DEV_TEST_EMAIL: undefined,
    },
    async () => {
      const req = createMockReq({ method: 'POST', body: validPayload });
      const res = createMockRes();
      await handleContactRequest(req, res);
      assert.equal(res.statusCode, 500);
      const data = res.json();
      assert.equal(data.success, false);
      assert.equal(data.code, 'EMAIL_NOT_CONFIGURED');
    }
  );
});

test('Email provider failure returns 500 and never returns success', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: false,
    status: 502,
    text: async () => 'Upstream provider failure',
  });

  try {
    await withEnv(
      {
        NODE_ENV: 'production',
        RESEND_API_KEY: 're_test_dummy_key',
        SENDGRID_API_KEY: undefined,
      },
      async () => {
        const req = createMockReq({ method: 'POST', body: validPayload });
        const res = createMockRes();
        await handleContactRequest(req, res);
        assert.equal(res.statusCode, 500);
        const data = res.json();
        assert.equal(data.success, false);
        assert.equal(data.code, 'EMAIL_DELIVERY_FAILED');
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Valid contact submission with successful provider delivery returns 200', async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = '';
  globalThis.fetch = async (url) => {
    capturedUrl = url;
    return {
      ok: true,
      status: 200,
      text: async () => '{"id":"msg_123"}',
    };
  };

  try {
    await withEnv(
      {
        NODE_ENV: 'production',
        RESEND_API_KEY: 're_test_dummy_key',
        SENDGRID_API_KEY: undefined,
      },
      async () => {
        const req = createMockReq({ method: 'POST', body: validPayload });
        const res = createMockRes();
        await handleContactRequest(req, res);
        assert.equal(res.statusCode, 200);
        const data = res.json();
        assert.equal(data.success, true);
        assert.equal(capturedUrl, 'https://api.resend.com/emails');
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
