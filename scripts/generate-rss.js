import { Feed } from 'feed';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import process from 'process';
import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';
import matter from 'gray-matter';
import animations from '../src/content/animations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SITE_URL = 'https://sampatt.com';
const BLOG_DIR = path.join(__dirname, '../src/content/blog');
const NOTES_DIR = path.join(__dirname, '../src/content/notes');
const OUTPUT_DIR = path.join(__dirname, '../dist');

// Link-preview cards in public/media/og/, rendered by scripts/generate-og-images.js.
// Keep in step with OG_VERSION there (new filename = preview caches refetch).
const OG_IMAGE_VERSION = 'v1';
export const ogImage = (name) => `${SITE_URL}/media/og/${name}-${OG_IMAGE_VERSION}.png`;

// Section pages get their own preview instead of the home page's.
export const SECTION_PAGES = [
  { route: 'notes', title: 'Notes', image: 'notes', description: "Sam Patterson's research notes: archives, history, books, data and AI." },
  { route: 'blog', title: 'Blog', image: 'blog', description: 'Essays by Sam Patterson on AI, software, self-hosting and technology.' },
  { route: 'animations', title: 'Animations', image: 'animations', description: 'Short data animations about the scale of things in history, science and technology. Made for phones; sound on.' },
  { route: 'now', title: 'Now', image: 'now', description: 'What Sam Patterson is working on these days.' },
  { route: 'projects', title: 'Projects', image: 'projects', description: 'Things Sam Patterson has built.' },
  { route: 'portfolio', title: 'Portfolio', image: 'projects', description: 'Things Sam Patterson has built.' },
  { route: 'resume', title: 'Resume', image: 'resume', description: 'Sam Patterson: technical builder & communicator working at the intersection of AI, decentralization, and privacy.' },
  { route: 'about', title: 'About', image: 'home', description: 'Sam Patterson: technical builder & communicator working at the intersection of AI, decentralization, and privacy.' },
];

function writeRouteHtml(outputDir, route, html) {
  const dir = path.join(outputDir, ...route.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// Initialize markdown parser matching the website configuration
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
}).use(footnote);

md.renderer.rules.footnote_block_open = () =>
  '<section class="footnotes"><h2>References</h2><ol class="footnotes-list">\n';
md.renderer.rules.footnote_block_close = () => '</ol></section>\n';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getPostTimestamp(post) {
  const rawDate = post.frontmatter?.date || post.frontmatter?.created || post.date || post.created;
  if (!rawDate) return 0;
  const time = new Date(rawDate).getTime();
  return Number.isNaN(time) ? 0 : time;
}

export function sortPostsDescending(posts) {
  return [...posts].sort((a, b) => {
    const diff = getPostTimestamp(b) - getPostTimestamp(a);
    if (diff !== 0) return diff;
    return String(a.slug || '').localeCompare(String(b.slug || ''));
  });
}

function extractUrlFromEmbedContent(rawContent) {
  const trimmed = String(rawContent || '').trim();
  // Handle markdown link syntax: [text](url)
  const mdLinkMatch = trimmed.match(/\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/i);
  if (mdLinkMatch) {
    return mdLinkMatch[1];
  }
  // Handle HTML anchor syntax: <a href="url">
  const hrefMatch = trimmed.match(/href="([^"]+)"/i);
  if (hrefMatch) {
    return hrefMatch[1];
  }
  // Handle raw URL
  const urlMatch = trimmed.match(/https?:\/\/[^\s<>]+/i);
  if (urlMatch) {
    return urlMatch[0];
  }
  return '';
}

export function resolveShortcodesForFeed(
  markdown,
  { postSlug = '', noteTitles = {}, siteUrl = SITE_URL } = {}
) {
  const postUrl = postSlug ? `${siteUrl}/blog/${postSlug}` : siteUrl;

  let result = String(markdown || '');

  // Resolve {{note:slug}} to a link to the note
  result = result.replace(/\{\{note:([a-zA-Z0-9-]+)\}\}/g, (_, noteSlug) => {
    const title = noteTitles[noteSlug] || noteSlug;
    return `[Note: ${title}](${siteUrl}/notes/${noteSlug})`;
  });

  // Resolve {{viz:slug}} to a link to the interactive web version
  result = result.replace(/\{\{viz:([a-zA-Z0-9-]+)\}\}/g, () => {
    return `*[Interactive visualization available on the web version](${postUrl})*`;
  });

  // Resolve {{walking-calculator}}
  result = result.replace(/\{\{walking-calculator\}\}/g, () => {
    return `*[Interactive Walking Calculator available on the web version](${postUrl})*`;
  });

  // Resolve {{youtube:...}}
  result = result.replace(/\{\{youtube:\s*([\s\S]*?)\s*\}\}/gi, (_, rawContent) => {
    const url = extractUrlFromEmbedContent(rawContent);
    if (!url) return '';
    return `[Watch video on YouTube](${url})`;
  });

  // Resolve {{tweet:...}}
  result = result.replace(/\{\{tweet:\s*([\s\S]*?)\s*\}\}/gi, (_, rawContent) => {
    const url = extractUrlFromEmbedContent(rawContent);
    if (!url) return '';
    return `[View post on X](${url})`;
  });

  return result;
}

export function renderMarkdownForFeed(markdown, options = {}) {
  const resolved = resolveShortcodesForFeed(markdown, options);
  const rendered = md.render(resolved);
  // Strip any orphaned/undefined raw footnote markers that markdown-it-footnote did not match
  return rendered.replace(/\[\^[0-9a-zA-Z_-]+\]/g, '');
}

// The id in a post's NO-CAP box line, as printed by nocap.page/tools/nocap.py
export function findNocapId(markdown) {
  const line = String(markdown || '').match(/^\*\*NO-CAP\*\* ·.*$/m);
  return line?.[0].match(/`(nc-[0-9a-f]{12})`/)?.[1] || '';
}

export function renderOgHtml(
  templateHtml,
  { title, description = '', url, image = '', type = 'article', nocapId = '', siteTitleSuffix = ' - Sam Patterson' }
) {
  const safeTitle = escapeHtml(String(title || 'Sam Patterson').trim());
  const safeDescription = escapeHtml(String(description || '').trim());
  const safeUrl = escapeHtml(String(url || SITE_URL).trim());
  const safeImage = escapeHtml(String(image || '').trim());
  const safeType = escapeHtml(String(type || 'website').trim());

  let html = templateHtml;

  html = html.replace(/<title>.*?<\/title>/, () => `<title>${safeTitle}${siteTitleSuffix}</title>`);
  html = html.replace(
    /<meta property="og:type" content="[^"]*"/,
    () => `<meta property="og:type" content="${safeType}"`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"/,
    () => `<meta property="og:title" content="${safeTitle}"`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"/,
    () => `<meta property="og:description" content="${safeDescription}"`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"/,
    () => `<meta property="og:url" content="${safeUrl}"`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"/,
    () => `<meta property="og:image" content="${safeImage}"`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"/,
    () => `<meta name="twitter:title" content="${safeTitle}"`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"/,
    () => `<meta name="twitter:description" content="${safeDescription}"`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*"/,
    () => `<meta name="twitter:image" content="${safeImage}"`
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"/,
    () => `<meta name="description" content="${safeDescription}"`
  );
  // The registry's check looks for a post's NO-CAP id in the HTML, which otherwise only has the app shell.
  if (nocapId) {
    html = html.replace('</head>', () => `  <meta name="nocap" content="${escapeHtml(nocapId)}" />\n  </head>`);
  }
  // The template's 1200x630 size tags only describe the og cards; drop them for any other image.
  if (!safeImage.includes('/media/og/')) {
    html = html.replace(/[ \t]*<meta property="og:image:(?:width|height)" content="[^"]*" \/>\n?/g, '');
  }

  return html;
}

function formatLastMod(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

export function generateSitemapXml({
  blogPosts = [],
  notes = [],
  animationsList = [],
  siteUrl = SITE_URL,
}) {
  const staticPages = [
    { loc: `${siteUrl}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${siteUrl}/projects`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${siteUrl}/portfolio`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${siteUrl}/resume`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteUrl}/blog`, changefreq: 'daily', priority: '0.9' },
    { loc: `${siteUrl}/notes`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${siteUrl}/now`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteUrl}/animations`, changefreq: 'monthly', priority: '0.8' },
  ];

  const entries = [...staticPages];

  for (const post of blogPosts) {
    const lastmod = formatLastMod(
      post.frontmatter?.last_edited || post.frontmatter?.date || post.frontmatter?.created
    );
    entries.push({
      loc: `${siteUrl}/blog/${post.slug}`,
      lastmod,
      changefreq: 'monthly',
      priority: '0.8',
    });
  }

  for (const note of notes) {
    const lastmod = formatLastMod(
      note.frontmatter?.last_edited || note.frontmatter?.created || note.frontmatter?.date
    );
    entries.push({
      loc: `${siteUrl}/notes/${note.slug}`,
      lastmod,
      changefreq: 'monthly',
      priority: '0.6',
    });
  }

  for (const animation of animationsList) {
    const lastmod = formatLastMod(animation.date);
    entries.push({
      loc: `${siteUrl}/animations/${animation.slug}`,
      lastmod,
      changefreq: 'yearly',
      priority: '0.7',
    });
  }

  const urlBlocks = entries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(entry.loc)}</loc>`,
    ];
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }
    if (entry.changefreq) {
      lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    }
    if (entry.priority) {
      lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
    }
    lines.push('  </url>');
    return lines.join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

function buildNoteDescription(frontmatter, noteContent) {
  if (frontmatter?.description) {
    return String(frontmatter.description).trim();
  }
  const plain = String(noteContent || '')
    .replace(/\{\{[^}]+\}\}/g, '')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/[#*_`>[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;
}

function resolveAbsoluteUrl(maybeRelativeUrl, siteUrl = SITE_URL) {
  if (!maybeRelativeUrl) return '';
  const str = String(maybeRelativeUrl).trim();
  if (!str) return '';
  if (/^https?:\/\//i.test(str)) return str;
  return `${siteUrl}${str.startsWith('/') ? str : `/${str}`}`;
}

export async function generateRSSFeed({
  blogDir = BLOG_DIR,
  notesDir = NOTES_DIR,
  outputDir = OUTPUT_DIR,
  animationsList = animations,
} = {}) {
  console.log('RSS Generator: Starting feed, sitemap, and OG generation...');

  const feed = new Feed({
    title: "Sam Patterson's Blog",
    description: 'Thoughts on software development, AI, and technology',
    id: `${SITE_URL}/`,
    link: `${SITE_URL}/`,
    language: 'en',
    favicon: `${SITE_URL}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, Sam Patterson`,
    author: {
      name: 'Sam Patterson',
      link: SITE_URL,
    },
  });

  // Read all notes (used for {{note:...}} resolution, sitemap, and OG HTML)
  const noteFiles = fs.existsSync(notesDir)
    ? fs.readdirSync(notesDir).filter((file) => file.endsWith('.md'))
    : [];

  const notes = [];
  const noteTitles = {};
  for (const file of noteFiles) {
    const raw = fs.readFileSync(path.join(notesDir, file), 'utf8');
    const { data: frontmatter, content: noteContent } = matter(raw);
    const slug = file.replace(/\.md$/, '');
    const title = String(frontmatter.title || slug).trim();
    noteTitles[slug] = title;
    notes.push({ file, slug, frontmatter, noteContent });
  }
  const sortedNotes = sortPostsDescending(notes);

  // Read and sort all blog posts descending by date
  console.log('RSS Generator: Reading blog posts from:', blogDir);
  const blogFiles = fs.readdirSync(blogDir).filter((file) => file.endsWith('.md'));
  console.log('RSS Generator: Found', blogFiles.length, 'blog posts');

  const rawPosts = blogFiles.map((file) => {
    const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
    const { data: frontmatter, content: postContent } = matter(raw);
    const slug = file.replace(/\.md$/, '');
    return { file, slug, frontmatter, postContent };
  });

  const posts = sortPostsDescending(rawPosts);

  for (const { slug, frontmatter, postContent } of posts) {
    const title = frontmatter.title || 'Untitled';
    const description = frontmatter.description || '';
    const image = frontmatter.image || null;
    const date = frontmatter.date;
    const created = frontmatter.created;

    const htmlContent = renderMarkdownForFeed(postContent, {
      postSlug: slug,
      noteTitles,
    });
    const url = `${SITE_URL}/blog/${slug}`;

    const feedItem = {
      title: String(title).trim(),
      id: url,
      link: url,
      description: String(description).trim(),
      content: htmlContent,
      date: date ? new Date(date) : (created ? new Date(created) : new Date()),
      author: [{
        name: 'Sam Patterson',
        link: SITE_URL,
      }],
    };

    if (image && String(image).trim().startsWith('http')) {
      feedItem.image = String(image).trim();
    }

    feed.addItem(feedItem);
  }

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write RSS, Atom, JSON feeds
  console.log('RSS Generator: Writing feed files...');
  fs.writeFileSync(path.join(outputDir, 'rss.xml'), feed.rss2());
  fs.writeFileSync(path.join(outputDir, 'feed.json'), feed.json1());
  fs.writeFileSync(path.join(outputDir, 'atom.xml'), feed.atom1());

  // Write auto-generated sitemap.xml
  console.log('RSS Generator: Writing sitemap.xml...');
  const sitemapXml = generateSitemapXml({
    blogPosts: posts,
    notes: sortedNotes,
    animationsList,
  });
  fs.writeFileSync(path.join(outputDir, 'sitemap.xml'), sitemapXml);

  // Generate blog post metadata to inject during build
  const indexHtml = fs.readFileSync(path.join(outputDir, 'index.html'), 'utf8');
  const blogsData = {};

  for (const { slug, frontmatter, postContent } of posts) {
    const title = String(frontmatter.title || 'Untitled').trim();
    const description = String(frontmatter.description || '').trim();
    const rawImage = frontmatter.image || null;
    const image = rawImage ? String(rawImage).trim() : null;
    blogsData[slug] = { title, description, image };
  }

  fs.writeFileSync(
    path.join(outputDir, 'blog-metadata.js'),
    `window.BLOG_METADATA = ${JSON.stringify(blogsData)};`
  );

  // Generate per-post OG HTML files
  let blogHtmlCount = 0;
  for (const { slug, frontmatter, postContent } of posts) {
    const postHtml = renderOgHtml(indexHtml, {
      title: frontmatter.title || 'Untitled',
      description: frontmatter.description || '',
      url: `${SITE_URL}/blog/${slug}`,
      image: resolveAbsoluteUrl(frontmatter.image) || ogImage('blog'),
      type: 'article',
      nocapId: findNocapId(postContent),
    });

    const postDir = path.join(outputDir, 'blog', slug);
    fs.mkdirSync(postDir, { recursive: true });
    fs.writeFileSync(path.join(postDir, 'index.html'), postHtml);
    blogHtmlCount++;
  }

  // Generate per-note OG HTML files
  let noteHtmlCount = 0;
  for (const { slug, frontmatter, noteContent } of sortedNotes) {
    const noteHtml = renderOgHtml(indexHtml, {
      title: frontmatter.title || slug,
      description: buildNoteDescription(frontmatter, noteContent),
      url: `${SITE_URL}/notes/${slug}`,
      image: resolveAbsoluteUrl(frontmatter.image) || ogImage('notes'),
      type: 'article',
    });

    const noteDir = path.join(outputDir, 'notes', slug);
    fs.mkdirSync(noteDir, { recursive: true });
    fs.writeFileSync(path.join(noteDir, 'index.html'), noteHtml);
    noteHtmlCount++;
  }

  // Generate per-animation OG HTML files
  let animationHtmlCount = 0;
  for (const animation of animationsList) {
    const animationHtml = renderOgHtml(indexHtml, {
      title: animation.title,
      description: animation.summary || '',
      url: `${SITE_URL}/animations/${animation.slug}`,
      image: resolveAbsoluteUrl(animation.poster) || ogImage('animations'),
      type: 'website',
    });

    const animDir = path.join(outputDir, 'animations', animation.slug);
    fs.mkdirSync(animDir, { recursive: true });
    fs.writeFileSync(path.join(animDir, 'index.html'), animationHtml);
    animationHtmlCount++;
  }

  // Section pages (/notes, /blog, ...) and note tag pages
  for (const section of SECTION_PAGES) {
    writeRouteHtml(
      outputDir,
      section.route,
      renderOgHtml(indexHtml, {
        title: section.title,
        description: section.description,
        url: `${SITE_URL}/${section.route}`,
        image: ogImage(section.image),
        type: 'website',
      })
    );
  }

  const noteTags = new Set();
  for (const { frontmatter } of sortedNotes) {
    const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
    for (const tag of tags) {
      const t = String(tag || '').trim();
      if (/^[A-Za-z0-9_-]+$/.test(t)) noteTags.add(t);
    }
  }
  for (const tag of noteTags) {
    writeRouteHtml(
      outputDir,
      `notes/tags/${tag}`,
      renderOgHtml(indexHtml, {
        title: `Notes tagged #${tag}`,
        description: `Sam Patterson's notes tagged #${tag}.`,
        url: `${SITE_URL}/notes/tags/${tag}`,
        image: ogImage('notes'),
        type: 'website',
      })
    );
  }

  console.log(
    `RSS Generator: Generated OG HTML for ${SECTION_PAGES.length} sections, ${noteTags.size} note tags, ${blogHtmlCount} blog posts, ${noteHtmlCount} notes, and ${animationHtmlCount} animations.`
  );
  console.log('RSS Generator: Feed, sitemap, and metadata generation complete!');
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  generateRSSFeed().catch((error) => {
    console.error('RSS Generator Error:', error);
    process.exit(1);
  });
}
