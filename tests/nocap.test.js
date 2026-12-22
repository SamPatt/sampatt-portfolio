import test from 'node:test';
import assert from 'node:assert/strict';
import { findNocapId, renderOgHtml } from '../scripts/generate-rss.js';
import { waitForPost } from '../scripts/notify-subscribers.js';

const BOX = 'Text about `nc-000000000000`.\n\n**NO-CAP** · This piece makes 1 falsifiable prediction, filed to be checked. [See the entry](https://nocap.page/registry/#nc-da67d99cada7) `nc-da67d99cada7`';

test('the NO-CAP id comes only from the box line', () => {
  assert.equal(findNocapId(BOX), 'nc-da67d99cada7');
  assert.equal(findNocapId('Mentions `nc-000000000000` only.'), '');
});

test('the page HTML carries the id only when there is one', () => {
  const page = '<head><title>x</title></head>';
  assert.match(renderOgHtml(page, { title: 't', nocapId: 'nc-da67d99cada7' }), /<meta name="nocap" content="nc-da67d99cada7" \/>\s*<\/head>/);
  assert.doesNotMatch(renderOgHtml(page, { title: 't' }), /nocap/);
});

test('the newsletter waits for the post page and gives up if it never appears', async () => {
  let calls = 0;
  const ok = (html) => ({ ok: true, text: async () => html });
  const live = async () => ok(++calls < 3 ? '<app shell>' : '<meta property="og:url" content="https://sampatt.com/blog/a-post"');
  await waitForPost('a-post', { fetchImpl: live, delayMs: 0 });
  assert.equal(calls, 3);
  await assert.rejects(waitForPost('a-post', { fetchImpl: async () => ok('<app shell>'), tries: 2, delayMs: 0 }), /not live/);
});
