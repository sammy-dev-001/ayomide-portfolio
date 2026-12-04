const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const LIMITS = {
  name: 120,
  email: 254,
  scope: 120,
  timeline: 80,
  message: 5000,
};

function cleanSingleLine(value, maxLength) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanMessage(value, maxLength) {
  return String(value || '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return req.body;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = readBody(req);
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (cleanSingleLine(body.website, 200)) {
    return res.status(200).json({ ok: true });
  }

  const name = cleanSingleLine(body.name, LIMITS.name);
  const email = cleanSingleLine(body.email, LIMITS.email).toLowerCase();
  const scope = cleanSingleLine(body.scope, LIMITS.scope) || 'General Inquiry';
  const timeline = cleanSingleLine(body.timeline, LIMITS.timeline) || 'Flexible';
  const message = cleanMessage(body.message, LIMITS.message);

  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Please provide your name.' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (!message || message.length < 10) {
    return res.status(400).json({ error: 'Please add a little more detail to your brief.' });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return res.status(503).json({
      error: 'Email service is not configured yet.',
      code: 'EMAIL_NOT_CONFIGURED',
    });
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio brief — ${scope} — ${name}`,
        from_name: 'Ayomide Daniyan Portfolio',
        name,
        email,
        replyto: email,
        scope,
        timeline,
        message,
        botcheck: false,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      console.error('[contact] Web3Forms rejected the submission', {
        status: response.status,
        message: data.message,
      });
      return res.status(502).json({
        error: 'The email service could not accept the brief. Please try email directly.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('[contact] Failed to reach Web3Forms', error);
    return res.status(502).json({
      error: 'Could not reach the email service. Please try again or email directly.',
    });
  }
}
