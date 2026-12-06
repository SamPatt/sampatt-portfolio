const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

export function isValidEmail(value) {
  if (typeof value !== 'string') return false;
  const email = value.trim();
  if (!email || email.length > MAX_EMAIL_LENGTH) return false;
  if (/[\r\n]/.test(email)) return false;
  return EMAIL_REGEX.test(email);
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

export function createSubscribeHandler({
  fetchImpl = globalThis.fetch,
  env = process.env,
} = {}) {
  return async function subscribeHandler(event) {
    const method = (event?.httpMethod || '').toUpperCase();

    if (method === 'OPTIONS') {
      return {
        statusCode: 204,
        headers: {
          Allow: 'POST, OPTIONS',
        },
        body: '',
      };
    }

    if (method !== 'POST') {
      return {
        statusCode: 405,
        headers: {
          ...JSON_HEADERS,
          Allow: 'POST, OPTIONS',
        },
        body: JSON.stringify({ error: 'Method not allowed' }),
      };
    }

    let body;
    try {
      const rawBody = event?.isBase64Encoded
        ? Buffer.from(event.body || '', 'base64').toString('utf8')
        : event?.body || '';
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(400, { error: 'Invalid JSON request body' });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonResponse(400, { error: 'Invalid request payload' });
    }

    // Honeypot anti-bot guard: silently succeed without touching Listmonk
    const honeypotValue =
      (typeof body.website === 'string' && body.website.trim()) ||
      (typeof body.company === 'string' && body.company.trim());
    if (honeypotValue) {
      return jsonResponse(200, {
        message: 'Please check your email to confirm your subscription.',
      });
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    if (!isValidEmail(email)) {
      return jsonResponse(400, { error: 'Please enter a valid email address.' });
    }

    const listmonkUrl = (env.LISTMONK_URL || '').trim().replace(/\/+$/, '');
    const username = (env.LISTMONK_USERNAME || '').trim();
    const apiKey = (env.LISTMONK_API_KEY || '').trim();
    const parsedListId = Number.parseInt(env.LISTMONK_LIST_ID || '1', 10);
    const listId = Number.isInteger(parsedListId) && parsedListId > 0 ? parsedListId : 1;

    if (!listmonkUrl || !username || !apiKey) {
      console.error('Missing required Listmonk environment variables');
      return jsonResponse(500, {
        error: 'Newsletter subscription service is temporarily unavailable.',
      });
    }

    const authHeader = `Basic ${Buffer.from(`${username}:${apiKey}`).toString('base64')}`;

    try {
      const upstream = await fetchImpl(`${listmonkUrl}/api/subscribers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authHeader,
        },
        body: JSON.stringify({
          email,
          name: '',
          status: 'enabled',
          lists: [listId],
          preconfirm_subscriptions: false,
        }),
      });

      if (upstream.status === 409) {
        return jsonResponse(409, {
          error: 'This email address is already subscribed.',
        });
      }

      if (!upstream.ok) {
        console.error('Listmonk subscription failed with status:', upstream.status);
        return jsonResponse(502, {
          error: 'Failed to subscribe. Please try again later.',
        });
      }

      return jsonResponse(200, {
        message: 'Thanks for subscribing! Please check your email to confirm your subscription.',
      });
    } catch (error) {
      console.error('Listmonk request error:', error);
      return jsonResponse(502, {
        error: 'Failed to subscribe. Please try again later.',
      });
    }
  };
}

export const handler = createSubscribeHandler();
