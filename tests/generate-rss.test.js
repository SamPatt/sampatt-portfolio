import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sortPostsDescending,
  resolveShortcodesForFeed,
  renderMarkdownForFeed,
  renderOgHtml,
  generateSitemapXml,
} from '../scripts/generate-rss.js';
import { extractExcerpt } from '../scripts/generate-content-index.js';

test('sortPostsDescending orders posts newest-first using date or created', () => {
  const posts = [
    { slug: 'oldest', frontmatter: { date: '2024-01-01' } },
    { slug: 'newest', frontmatter: { date: '2026-11-30' } },
    { slug: 'middle', frontmatter: { created: '2025-06-15' } },
  ];

  const sorted = sortPostsDescending(posts);
  assert.deepEqual(
    sorted.map((p) => p.slug),
    ['newest', 'middle', 'oldest']
  );
});

test('resolveShortcodesForFeed and renderMarkdownForFeed clean all custom shortcodes and footnotes', () => {
  const mdInput = [
    'Intro text with citation.[^1]',
    '',
    '{{note:chip-war}}',
    '',
    '{{viz:frequency-modulation}}',
    '',
    '{{walking-calculator}}',
    '',
    '{{youtube:https://youtu.be/cjOrSb7hUS8}}',
    '',
    '{{youtube:[https://youtu.be/old](https://youtu.be/nRHjxTTxoEU)}}',
    '',
    '{{tweet:https://x.com/user/status/12345}}',
    '',
    '[^1]: Source note with [link](https://example.com).',
  ].join('\n');

  const resolved = resolveShortcodesForFeed(mdInput, {
    postSlug: 'demo-post',
    noteTitles: { 'chip-war': 'Chip War' },
  });

  assert.doesNotMatch(resolved, /\{\{/);
  assert.match(resolved, /\[Note: Chip War\]\(https:\/\/sampatt\.com\/notes\/chip-war\)/);
  assert.match(resolved, /https:\/\/sampatt\.com\/blog\/demo-post/);
  assert.match(resolved, /\[Watch video on YouTube\]\(https:\/\/youtu\.be\/cjOrSb7hUS8\)/);
  assert.match(resolved, /\[Watch video on YouTube\]\(https:\/\/youtu\.be\/nRHjxTTxoEU\)/);
  assert.match(resolved, /\[View post on X\]\(https:\/\/x\.com\/user\/status\/12345\)/);

  const html = renderMarkdownForFeed(mdInput, {
    postSlug: 'demo-post',
    noteTitles: { 'chip-war': 'Chip War' },
  });

  assert.doesNotMatch(html, /\{\{/);
  assert.doesNotMatch(html, /\[\^1\]/);
  assert.match(html, /<section class="footnotes">/);
  assert.match(html, /Source note with/);
});

test('renderOgHtml escapes HTML and handles special replacement characters like $&', () => {
  const template = `
    <title>Default</title>
    <meta name="description" content="" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="" />
    <meta property="og:description" content="" />
    <meta property="og:url" content="" />
    <meta property="og:image" content="" />
    <meta name="twitter:title" content="" />
    <meta name="twitter:description" content="" />
    <meta name="twitter:image" content="" />
  `;

  const out = renderOgHtml(template, {
    title: 'Cost $& "Quotes" <tag>',
    description: "Sam's note & summary",
    url: 'https://sampatt.com/notes/test',
    image: 'https://sampatt.com/media/poster.jpg',
    type: 'article',
  });

  assert.match(out, /<title>Cost \$&amp; &quot;Quotes&quot; &lt;tag&gt; - Sam Patterson<\/title>/);
  assert.match(out, /<meta property="og:type" content="article"/);
  assert.match(out, /<meta property="og:description" content="Sam&#039;s note &amp; summary"/);
  assert.match(out, /<meta property="og:image" content="https:\/\/sampatt\.com\/media\/poster\.jpg"/);
});

test('generateSitemapXml includes static routes, blog posts, notes, and animations', () => {
  const xml = generateSitemapXml({
    blogPosts: [{ slug: 'my-post', frontmatter: { date: '2026-11-30' } }],
    notes: [{ slug: 'my-note', frontmatter: { created: '2026-10-01' } }],
    animationsList: [{ slug: 'titanic', date: '2026-11-25' }],
  });

  assert.match(xml, /<loc>https:\/\/sampatt\.com\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/sampatt\.com\/notes<\/loc>/);
  assert.match(xml, /<loc>https:\/\/sampatt\.com\/blog\/my-post<\/loc>/);
  assert.match(xml, /<loc>https:\/\/sampatt\.com\/notes\/my-note<\/loc>/);
  assert.match(xml, /<loc>https:\/\/sampatt\.com\/animations\/titanic<\/loc>/);
  assert.match(xml, /<lastmod>2026-11-30<\/lastmod>/);
});

test('extractExcerpt strips shortcodes and footnotes cleanly', () => {
  const { excerpt } = extractExcerpt(
    'First paragraph[^1].\n\n{{viz:radio-spectrum}}\n\nSecond paragraph with [[wiki-link]].\n\n[^1]: Footnote body.'
  );
  assert.doesNotMatch(excerpt, /\{\{/);
  assert.doesNotMatch(excerpt, /\[\[/);
  assert.doesNotMatch(excerpt, /Footnote body/);
  assert.match(excerpt, /First paragraph/);
  assert.match(excerpt, /wiki-link/);
});

test('renderOgHtml keeps 1200x630 size tags only for og cards', () => {
  const template = `<meta property="og:image" content="" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
`;
  const card = renderOgHtml(template, { title: 'Notes', image: 'https://sampatt.com/media/og/notes-v1.png' });
  assert.match(card, /og:image:width/);
  const poster = renderOgHtml(template, { title: 'T', image: 'https://sampatt.com/media/animations/t/p.jpg' });
  assert.doesNotMatch(poster, /og:image:(width|height)/);
});
