import test from 'node:test';
import assert from 'node:assert/strict';
import { createSubscribeHandler, isValidEmail } from '../netlify/functions/subscribe.js';

const TEST_ENV = {
  LISTMONK_URL: 'https://listmonk.example.com/',
  LISTMONK_USERNAME: 'apiuser',
  LISTMONK_API_KEY: 'super-secret-key',
  LISTMONK_LIST_ID: '3',
};

test('isValidEmail accepts standard emails and rejects invalid input', () => {
  assert.equal(isValidEmail('reader@example.com'), true);
  assert.equal(isValidEmail('sam+news@sub.sampatt.com'), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('bad@localhost'), false);
  assert.equal(isValidEmail('inject\n@example.com'), false);
  assert.equal(isValidEmail(`${'a'.repeat(250)}@example.com`), false);
});

test('rejects non-POST methods with 405', async () => {
  const handler = createSubscribeHandler({ env: TEST_ENV });
  const res = await handler({ httpMethod: 'GET' });
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'POST, OPTIONS');
});

test('returns 400 for invalid JSON or invalid email', async () => {
  const handler = createSubscribeHandler({ env: TEST_ENV });

  const badJson = await handler({ httpMethod: 'POST', body: '{oops' });
  assert.equal(badJson.statusCode, 400);

  const badEmail = await handler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: 'not-valid' }),
  });
  assert.equal(badEmail.statusCode, 400);
});

test('silently succeeds when honeypot field is filled without calling Listmonk', async () => {
  let called = false;
  const handler = createSubscribeHandler({
    env: TEST_ENV,
    fetchImpl: async () => {
      called = true;
      return new Response('{}', { status: 200 });
    },
  });

  const res = await handler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: 'bot@example.com', website: 'http://spam.invalid' }),
  });

  assert.equal(res.statusCode, 200);
  assert.equal(called, false);
});

test('returns 500 when Listmonk env vars are missing', async () => {
  const handler = createSubscribeHandler({ env: {} });
  const res = await handler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: 'reader@example.com' }),
  });
  assert.equal(res.statusCode, 500);
  assert.doesNotMatch(res.body, /LISTMONK_/);
});

test('submits double opt-in (preconfirm_subscriptions: false) with server-side Basic auth', async () => {
  const calls = [];
  const handler = createSubscribeHandler({
    env: TEST_ENV,
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      return new Response(JSON.stringify({ data: { id: 42 } }), { status: 200 });
    },
  });

  const res = await handler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: '  reader@example.com  ', website: '' }),
  });

  assert.equal(res.statusCode, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://listmonk.example.com/api/subscribers');
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(
    calls[0].init.headers.Authorization,
    `Basic ${Buffer.from('apiuser:super-secret-key').toString('base64')}`
  );

  const sentBody = JSON.parse(calls[0].init.body);
  assert.deepEqual(sentBody, {
    email: 'reader@example.com',
    name: '',
    status: 'enabled',
    lists: [3],
    preconfirm_subscriptions: false,
  });
});

test('maps Listmonk 409 conflict and 5xx upstream failures cleanly', async () => {
  const conflictHandler = createSubscribeHandler({
    env: TEST_ENV,
    fetchImpl: async () => new Response('{}', { status: 409 }),
  });
  const conflictRes = await conflictHandler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: 'existing@example.com' }),
  });
  assert.equal(conflictRes.statusCode, 409);

  const errorHandler = createSubscribeHandler({
    env: TEST_ENV,
    fetchImpl: async () => new Response('internal details', { status: 500 }),
  });
  const errorRes = await errorHandler({
    httpMethod: 'POST',
    body: JSON.stringify({ email: 'reader@example.com' }),
  });
  assert.equal(errorRes.statusCode, 502);
  assert.doesNotMatch(errorRes.body, /internal details/);
});
