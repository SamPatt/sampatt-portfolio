import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  parseBlogPost,
  buildCampaignPayload,
  processBlogFile,
} from '../scripts/notify-subscribers.js';

function withTempMarkdown(content, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'notify-test-'));
  const filePath = path.join(dir, '2026-12-05-hello-world.md');
  fs.writeFileSync(filePath, content, 'utf8');
  return Promise.resolve()
    .then(() => fn(filePath))
    .finally(() => fs.rmSync(dir, { recursive: true, force: true }));
}

test('parseBlogPost parses frontmatter and strips shortcodes in preview', () => {
  const raw = `---
title: 'Quotes "and" <tags>'
description: "Line's description"
send_newsletter: true
---

# Heading

First paragraph with **bold** and a citation.[^1]

{{viz:radio-spectrum}}

Second paragraph.

[^1]: Ref text.
`;

  const post = parseBlogPost(raw, 'src/content/blog/sample-post.md');
  assert.equal(post.slug, 'sample-post');
  assert.equal(post.title, 'Quotes "and" <tags>');
  assert.equal(post.sendNewsletter, true);
  assert.match(post.previewHtml, /<strong>bold<\/strong>/);
  assert.doesNotMatch(post.previewHtml, /\{\{/);
  assert.doesNotMatch(post.previewHtml, /\[\^1\]/);
});

test('buildCampaignPayload safely serializes quotes and special characters via JSON.stringify', () => {
  const payload = buildCampaignPayload({
    slug: 'sample-post',
    title: 'Sam\'s "Big" Post & More',
    description: 'Includes "quotes" and <angles>',
    previewHtml: '<p>Preview "text"</p>',
    listId: 7,
    isTest: true,
  });

  const serialized = JSON.stringify(payload);
  const parsed = JSON.parse(serialized);
  assert.equal(parsed.name, '[TEST] New Post: Sam\'s "Big" Post & More');
  assert.deepEqual(parsed.lists, [7]);
  assert.equal(parsed.status, 'draft');
  assert.match(parsed.body, /&quot;Big&quot;/);
  assert.match(parsed.body, /https:\/\/sampatt\.com\/blog\/sample-post/);
});

test('processBlogFile skips posts without send_newsletter: true in production mode', async () => {
  const raw = `---
title: Quiet Post
send_newsletter: false
---

Body text.
`;

  await withTempMarkdown(raw, async (filePath) => {
    let called = false;
    const result = await processBlogFile(filePath, {
      env: {},
      fetchImpl: async () => {
        called = true;
        return new Response('{}');
      },
      logger: { log: () => {} },
    });
    assert.equal(result.status, 'skipped');
    assert.equal(called, false);
  });
});

test('processBlogFile in --test mode without LISTMONK_TEST_LIST_ID stays dry-run and never hits API', async () => {
  const raw = `---
title: Test Post
description: Desc
---

Body text.
`;

  await withTempMarkdown(raw, async (filePath) => {
    let called = false;
    const result = await processBlogFile(filePath, {
      isTest: true,
      env: {
        LISTMONK_URL: 'https://listmonk.example.com',
        LISTMONK_USERNAME: 'u',
        LISTMONK_API_KEY: 'k',
      },
      fetchImpl: async () => {
        called = true;
        return new Response('{}');
      },
      logger: { log: () => {} },
    });
    assert.equal(result.status, 'dry-run');
    assert.equal(called, false);
  });
});

test('processBlogFile in --test mode with LISTMONK_TEST_LIST_ID creates draft only and NEVER starts campaign', async () => {
  const raw = `---
title: Test Post
description: Desc
---

Body text.
`;

  await withTempMarkdown(raw, async (filePath) => {
    const calls = [];
    const result = await processBlogFile(filePath, {
      isTest: true,
      env: {
        LISTMONK_URL: 'https://listmonk.example.com',
        LISTMONK_USERNAME: 'u',
        LISTMONK_API_KEY: 'k',
        LISTMONK_TEST_LIST_ID: '99',
      },
      fetchImpl: async (url, init) => {
        calls.push({ url, method: init.method, body: JSON.parse(init.body) });
        return new Response(JSON.stringify({ data: { id: 123 } }), { status: 200 });
      },
      logger: { log: () => {} },
    });

    assert.equal(result.status, 'draft');
    assert.equal(result.campaignId, 123);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://listmonk.example.com/api/campaigns');
    assert.deepEqual(calls[0].body.lists, [99]);
    assert.equal(calls[0].body.status, 'draft');
  });
});

test('processBlogFile in production mode creates and starts campaign', async () => {
  const raw = `---
title: Launch Post
description: Ready to go
send_newsletter: true
---

Hello subscribers.
`;

  await withTempMarkdown(raw, async (filePath) => {
    const calls = [];
    const result = await processBlogFile(filePath, {
      env: {
        LISTMONK_URL: 'https://listmonk.example.com',
        LISTMONK_USERNAME: 'u',
        LISTMONK_API_KEY: 'k',
        LISTMONK_LIST_ID: '1',
      },
      fetchImpl: async (url, init) => {
        calls.push({ url, method: init.method, body: init.body ? JSON.parse(init.body) : null });
        if (url.endsWith('/api/campaigns')) {
          return new Response(JSON.stringify({ data: { id: 555 } }), { status: 200 });
        }
        return new Response(JSON.stringify({ data: { status: 'running' } }), { status: 200 });
      },
      logger: { log: () => {} },
    });

    assert.equal(result.status, 'running');
    assert.equal(calls.length, 2);
    assert.equal(calls[1].url, 'https://listmonk.example.com/api/campaigns/555/status');
    assert.deepEqual(calls[1].body, { status: 'running' });
  });
});
