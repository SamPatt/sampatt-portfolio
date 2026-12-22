import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';

const __filename = fileURLToPath(import.meta.url);

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
});

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function stripShortcodesForPreview(markdown) {
  return String(markdown || '')
    .replace(/^\[\^[^\]]+\]:.*$/gm, '')
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/\{\{[^}]+\}\}/g, '')
    .trim();
}

export function parseBlogPost(rawContent, filePath) {
  const { data: frontmatter, content } = matter(rawContent);
  const slug = path.basename(filePath, '.md');
  const title = String(frontmatter.title || slug).trim();
  const description = String(frontmatter.description || '').trim();
  const sendNewsletter = frontmatter.send_newsletter === true;

  const cleaned = stripShortcodesForPreview(content);
  const previewParagraphs = cleaned
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !block.startsWith('#'))
    .slice(0, 2);

  const previewSource = previewParagraphs.length > 0
    ? previewParagraphs.join('\n\n')
    : cleaned.split('\n').filter((line) => line.trim()).slice(0, 3).join('\n');

  const previewHtml = md.render(previewSource).trim();

  return {
    slug,
    title,
    description,
    sendNewsletter,
    previewHtml,
  };
}

export function buildCampaignPayload({
  slug,
  title,
  description,
  previewHtml,
  listId,
  isTest = false,
}) {
  const prefix = isTest ? '[TEST] ' : '';
  const safeTitle = escapeHtml(title);
  const safeDescription = description ? `<p>${escapeHtml(description)}</p>` : '';
  const postUrl = `https://sampatt.com/blog/${encodeURIComponent(slug)}`;

  const body = [
    `<h1>${safeTitle}</h1>`,
    safeDescription,
    previewHtml,
    `<p><a href="${postUrl}">Read more &rarr;</a></p>`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    name: `${prefix}New Post: ${title}`,
    subject: `${prefix}New Blog Post: ${title}`,
    lists: [listId],
    from_email: 'Sam Patterson <newsletter@sampatt.com>',
    type: 'regular',
    content_type: 'richtext',
    body,
    status: 'draft',
  };
}

function parsePositiveInt(value) {
  if (value === undefined || value === null || value === '') return null;
  const parsed = Number.parseInt(String(value).trim(), 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

export async function resolveListId({
  env = process.env,
  isTest = false,
  fetchImpl = globalThis.fetch,
  authHeader,
  listmonkUrl,
}) {
  if (isTest) {
    return parsePositiveInt(env.LISTMONK_TEST_LIST_ID);
  }

  const configuredListId = parsePositiveInt(env.LISTMONK_LIST_ID);
  if (configuredListId) {
    return configuredListId;
  }

  const response = await fetchImpl(`${listmonkUrl}/api/lists`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Listmonk lists (status ${response.status})`);
  }

  const json = await response.json();
  const lists = json?.data?.results || json?.data || [];
  const firstId = Array.isArray(lists) && lists.length > 0 ? parsePositiveInt(lists[0]?.id) : null;
  if (!firstId) {
    throw new Error('No Listmonk lists found');
  }
  return firstId;
}

export async function processBlogFile(
  filePath,
  {
    env = process.env,
    fetchImpl = globalThis.fetch,
    isTest = false,
    dryRun = false,
    draftOnly = false,
    logger = console,
  } = {}
) {
  const rawContent = fs.readFileSync(filePath, 'utf8');
  const post = parseBlogPost(rawContent, filePath);

  if (!isTest && !post.sendNewsletter) {
    logger.log(`Skipping newsletter for ${filePath} (send_newsletter is not true)`);
    return { status: 'skipped', slug: post.slug };
  }

  // Test mode NEVER starts a campaign and NEVER targets production lists.
  const effectiveDraftOnly = isTest ? true : draftOnly;
  const testListId = isTest ? parsePositiveInt(env.LISTMONK_TEST_LIST_ID) : null;

  if (dryRun || (isTest && !testListId)) {
    const reason = dryRun
      ? 'dry-run mode'
      : 'LISTMONK_TEST_LIST_ID is not set (refusing to target production list)';
    const payload = buildCampaignPayload({
      ...post,
      listId: testListId || 0,
      isTest,
    });
    logger.log(`[DRY RUN] ${filePath} (${reason})`);
    logger.log(JSON.stringify(payload, null, 2));
    return { status: 'dry-run', slug: post.slug, payload };
  }

  const listmonkUrl = (env.LISTMONK_URL || '').trim().replace(/\/+$/, '');
  const username = (env.LISTMONK_USERNAME || '').trim();
  const apiKey = (env.LISTMONK_API_KEY || '').trim();

  if (!listmonkUrl || !username || !apiKey) {
    throw new Error('Missing LISTMONK_URL, LISTMONK_USERNAME, or LISTMONK_API_KEY');
  }

  const authHeader = `Basic ${Buffer.from(`${username}:${apiKey}`).toString('base64')}`;
  const listId = await resolveListId({
    env,
    isTest,
    fetchImpl,
    authHeader,
    listmonkUrl,
  });

  if (!listId) {
    throw new Error('Unable to resolve a valid Listmonk list ID');
  }

  const payload = buildCampaignPayload({
    ...post,
    listId,
    isTest,
  });

  const createResponse = await fetchImpl(`${listmonkUrl}/api/campaigns`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
    body: JSON.stringify(payload),
  });

  const createJson = await createResponse.json().catch(() => ({}));
  const campaignId = createJson?.data?.id;

  if (!createResponse.ok || !campaignId) {
    throw new Error(
      `Failed to create Listmonk campaign (status ${createResponse.status}): ${JSON.stringify(createJson)}`
    );
  }

  logger.log(`Created draft campaign ${campaignId} for: ${post.title}`);

  if (effectiveDraftOnly) {
    logger.log(`Leaving campaign ${campaignId} in draft status.`);
    return { status: 'draft', slug: post.slug, campaignId, payload };
  }

  const startResponse = await fetchImpl(`${listmonkUrl}/api/campaigns/${campaignId}/status`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authHeader,
    },
    body: JSON.stringify({ status: 'running' }),
  });

  if (!startResponse.ok) {
    const startText = await startResponse.text().catch(() => '');
    throw new Error(
      `Campaign ${campaignId} created, but failed to start (status ${startResponse.status}): ${startText}`
    );
  }

  logger.log(`Started campaign ${campaignId} for: ${post.title}`);
  return { status: 'running', slug: post.slug, campaignId, payload };
}

// Netlify deploys while this runs; wait for the post's own page so the email never links to a missing post.
export async function waitForPost(slug, { fetchImpl = globalThis.fetch, tries = 60, delayMs = 5000 } = {}) {
  const url = `https://sampatt.com/blog/${encodeURIComponent(slug)}`;
  for (let i = 0; i < tries; i++) {
    const html = await fetchImpl(`${url}?check=${i}`).then((r) => (r.ok ? r.text() : ''), () => '');
    if (html.includes(`<meta property="og:url" content="${url}"`)) return;
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
  throw new Error(`${url} is not live; newsletter not sent`);
}

export function parseCliArgs(argv) {
  const options = {
    isTest: false,
    dryRun: false,
    draftOnly: false,
    files: [],
  };

  for (const arg of argv) {
    if (arg === '--test') {
      options.isTest = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--draft') {
      options.draftOnly = true;
    } else if (arg && !arg.startsWith('--')) {
      options.files.push(arg);
    }
  }

  return options;
}

async function main() {
  const options = parseCliArgs(process.argv.slice(2));

  if (options.files.length === 0 && process.env.ADDED_FILES) {
    options.files = process.env.ADDED_FILES.split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  if (options.files.length === 0) {
    console.log('No blog post files provided.');
    return;
  }

  for (const file of options.files) {
    const post = parseBlogPost(fs.readFileSync(file, 'utf8'), file);
    if (post.sendNewsletter && !options.isTest && !options.dryRun) await waitForPost(post.slug);
    await processBlogFile(file, options);
  }
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  main().catch((error) => {
    console.error('Newsletter notification error:', error);
    process.exit(1);
  });
}
