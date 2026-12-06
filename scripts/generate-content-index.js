import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'src/content/blog');
const DRAFTS_DIR = path.join(ROOT_DIR, 'src/content/drafts');
const NOTES_DIR = path.join(ROOT_DIR, 'src/content/notes');
const OUTPUT_DIR = path.join(ROOT_DIR, 'src/generated');

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
}).use(footnote);

function normalizeDate(value) {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString();
  }
  return String(value);
}

function stripShortcodes(markdown) {
  return String(markdown || '')
    .replace(/\{\{[^}]+\}\}/g, '')
    .replace(/\[\[([^\]]+)\]\]/g, '$1');
}

export function extractExcerpt(markdown, maxLength = 300) {
  const html = md.render(stripShortcodes(markdown));
  // Remove footnotes section before building preview excerpt
  const withoutFootnotes = html.replace(/<section class="footnotes">[\s\S]*?<\/section>/gi, '');
  const plainText = withoutFootnotes
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');

  const lines = plainText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const joined = lines.slice(0, 2).join('\n');
  const truncated = joined.length > maxLength || plainText.trim().length > maxLength;
  const excerpt = joined.slice(0, maxLength);

  return { excerpt, truncated };
}

function readMarkdownDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const fullPath = path.join(dirPath, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { data: attributes, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ''),
        attributes,
        content,
      };
    });
}

function sortByDateDesc(items, getDate) {
  return [...items].sort((a, b) => {
    const timeA = new Date(getDate(a) || 0).getTime();
    const timeB = new Date(getDate(b) || 0).getTime();
    const safeA = Number.isNaN(timeA) ? 0 : timeA;
    const safeB = Number.isNaN(timeB) ? 0 : timeB;
    return safeB - safeA;
  });
}

export function buildBlogIndex({ blogDir = BLOG_DIR, draftsDir = DRAFTS_DIR } = {}) {
  const published = readMarkdownDir(blogDir).map((entry) => ({ ...entry, isDraft: false }));
  const drafts = readMarkdownDir(draftsDir).map((entry) => ({ ...entry, isDraft: true }));

  const items = [...published, ...drafts].map(({ slug, isDraft, attributes, content }) => {
    const { excerpt, truncated } = extractExcerpt(content);
    return {
      slug,
      isDraft,
      title: attributes.title ? String(attributes.title) : slug,
      date: normalizeDate(attributes.date),
      created: normalizeDate(attributes.created),
      description: attributes.description ? String(attributes.description) : '',
      excerpt,
      truncated,
    };
  });

  return sortByDateDesc(items, (item) => item.date || item.created);
}

export function buildNotesIndex({ notesDir = NOTES_DIR } = {}) {
  const entries = readMarkdownDir(notesDir).map(({ slug, attributes, content }) => {
    const { excerpt, truncated } = extractExcerpt(content);
    const tags = Array.isArray(attributes.tags)
      ? attributes.tags.map((tag) => String(tag))
      : [];

    const note = {
      slug,
      title: attributes.title ? String(attributes.title) : slug,
      date: normalizeDate(attributes.date),
      created: normalizeDate(attributes.created),
      tags,
      excerpt,
      truncated,
    };

    if (attributes.rating !== undefined && attributes.rating !== null) {
      note.rating = attributes.rating;
    }

    return note;
  });

  const sortedNotes = sortByDateDesc(entries, (item) => item.created || item.date);

  const tags = {};
  for (const note of sortedNotes) {
    for (const tag of note.tags) {
      tags[tag] = (tags[tag] || 0) + 1;
    }
  }

  return { notes: sortedNotes, tags };
}

export function generateContentIndexes({
  blogDir = BLOG_DIR,
  draftsDir = DRAFTS_DIR,
  notesDir = NOTES_DIR,
  outputDir = OUTPUT_DIR,
} = {}) {
  fs.mkdirSync(outputDir, { recursive: true });

  const blogIndex = buildBlogIndex({ blogDir, draftsDir });
  const notesIndex = buildNotesIndex({ notesDir });

  fs.writeFileSync(
    path.join(outputDir, 'blog-index.json'),
    JSON.stringify(blogIndex)
  );
  fs.writeFileSync(
    path.join(outputDir, 'notes-index.json'),
    JSON.stringify(notesIndex)
  );

  return { blogCount: blogIndex.length, notesCount: notesIndex.notes.length };
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  const { blogCount, notesCount } = generateContentIndexes();
  console.log(
    `Content Index Generator: Generated index for ${blogCount} blog posts and ${notesCount} notes.`
  );
}
