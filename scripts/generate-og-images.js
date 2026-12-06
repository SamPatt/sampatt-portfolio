// Renders the link-preview (Open Graph) cards in public/media/og/ with headless Chrome.
// Run locally when a card should change: `node scripts/generate-og-images.js`.
// Not part of the build (Netlify has no Chrome). Bump OG_VERSION so link-preview caches refetch,
// and keep it in step with OG_IMAGE_VERSION in scripts/generate-rss.js.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import animations from '../src/content/animations.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public/media/og');
const OG_VERSION = 'v1';

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const notesIndex = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/generated/notes-index.json'), 'utf8'));
const blogIndex = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/generated/blog-index.json'), 'utf8'));

const fileUrl = (p) => `file://${path.join(ROOT, p)}`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #0E0E12; color: #E8E6E3; font-family: 'Sora', sans-serif; position: relative; }
.glow { position: absolute; inset: 0;
  background: radial-gradient(circle at 12% 18%, rgba(232,200,114,0.10), transparent 45%),
              radial-gradient(circle at 95% 100%, rgba(123,147,219,0.08), transparent 50%); }
.left { position: absolute; left: 80px; top: 0; bottom: 0; width: 560px;
  display: flex; flex-direction: column; justify-content: center; }
.kicker { font-family: 'JetBrains Mono', monospace; font-size: 24px; color: #E8C872; letter-spacing: 0.02em; margin-bottom: 26px; }
.kicker span { color: #636363; }
h1 { font-size: 104px; font-weight: 700; line-height: 1; letter-spacing: -0.03em; margin-bottom: 30px; }
p.sub { font-size: 30px; font-weight: 300; line-height: 1.4; color: #B8B6B3; }
.bar { position: absolute; left: 80px; bottom: 64px; width: 72px; height: 4px; background: #E8C872; }
.byline { position: absolute; left: 172px; bottom: 54px; font-size: 22px; color: #9A9A9A; }
.right { position: absolute; right: 0; top: 0; bottom: 0; width: 540px; overflow: hidden; }
.fade { position: absolute; inset: 0; background: linear-gradient(90deg, #0E0E12 0%, rgba(14,14,18,0) 22%),
  linear-gradient(180deg, rgba(14,14,18,0) 70%, #0E0E12 100%); }
.list { position: absolute; left: 50px; top: 56px; right: -40px; }
.row { border-left: 2px solid rgba(232,200,114,0.35); padding: 6px 0 6px 20px; margin-bottom: 22px; }
.row .d { font-family: 'JetBrains Mono', monospace; font-size: 16px; color: #E8C872; opacity: 0.8; margin-bottom: 6px; }
.row .t { font-size: 22px; line-height: 1.3; color: #D8D6D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tags { position: absolute; left: 50px; right: 30px; bottom: 54px; display: flex; flex-wrap: wrap; gap: 10px; }
.tag { font-family: 'JetBrains Mono', monospace; font-size: 17px; color: #9BAEE5; background: rgba(123,147,219,0.10);
  border: 1px solid rgba(123,147,219,0.25); border-radius: 6px; padding: 5px 11px; }
.posters { position: absolute; right: -20px; top: -40px; display: grid; grid-template-columns: repeat(3, 170px); gap: 16px;
  transform: rotate(6deg); transform-origin: top left; }
.posters img { width: 170px; height: 302px; object-fit: cover; border-radius: 8px; box-shadow: 0 8px 30px rgba(0,0,0,0.6); }
.posters img:nth-child(3n+2) { margin-top: 60px; }
.photo { position: absolute; right: 110px; top: 115px; width: 400px; height: 400px; border-radius: 50%;
  object-fit: cover; border: 4px solid rgba(232,200,114,0.6); box-shadow: 0 0 0 14px rgba(232,200,114,0.06); }
`;

function page({ kicker, title, sub, right = "", titleSize, byline = true }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="glow"></div>
<div class="right">${right}</div>
<div class="left">
  <div class="kicker">sampatt.com<span>${esc(kicker)}</span></div>
  <h1${titleSize ? ` style="font-size:${titleSize}px"` : ''}>${title}</h1>
  <p class="sub">${esc(sub)}</p>
</div>
${byline ? `<div class="bar"></div><div class="byline">Sam Patterson</div>` : ""}
</body></html>`;
}

const fmtDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

function datedList(items) {
  return `<div class="list">${items
    .map((i) => `<div class="row"><div class="d">${esc(i.d)}</div><div class="t">${esc(i.t)}</div></div>`)
    .join('')}</div><div class="fade"></div>`;
}

const topTags = Object.entries(notesIndex.tags || {})
  .sort((a, b) => b[1] - a[1])
  .slice(0, 9)
  .map(([t]) => t);

const notesRight =
  datedList(notesIndex.notes.slice(0, 4).map((n) => ({ d: fmtDate(n.created || n.date), t: n.title }))) +
  `<div class="tags">${topTags.map((t) => `<span class="tag">#${esc(t)}</span>`).join('')}</div>`;

const blogPosts = (Array.isArray(blogIndex) ? blogIndex : blogIndex.posts || []).slice(0, 7);
const blogRight = datedList(
  blogPosts.map((p) => {
    const m = String(p.slug || '').match(/^(\d{4}-\d{2}-\d{2})/);
    const d = p.date || p.created;
    return { d: d ? fmtDate(d) : m ? m[1] : "", t: p.title };
  })
);

const posterRight =
  `<div class="posters">${animations
    .slice(0, 9)
    .map((a) => `<img src="${fileUrl(path.join('public', a.poster))}">`)
    .join('')}</div><div class="fade"></div>`;

const cards = {
  home: page({
    kicker: '',
    title: 'Sam<br>Patterson',
    sub: 'Technical builder & communicator working on AI, decentralization, and privacy.',
    byline: false,
    right: `<img class="photo" src="${fileUrl('src/assets/sampatt.jpg')}">`,
  }),
  notes: page({
    kicker: '/notes',
    title: 'Notes',
    sub: 'Research notes: archives, history, books, data and AI.',
    right: notesRight,
  }),
  blog: page({
    kicker: '/blog',
    title: 'Blog',
    sub: 'Essays on AI, software, self-hosting and technology.',
    right: blogRight,
  }),
  animations: page({
    kicker: '/animations',
    title: 'Animations',
    titleSize: 92,
    sub: 'Short data animations about the scale of things.',
    right: posterRight,
  }),
  now: page({ kicker: '/now', title: 'Now', sub: "What I'm working on these days." }),
  projects: page({ kicker: '/projects', title: 'Projects', sub: 'Things I have built.' }),
  resume: page({ kicker: '/resume', title: 'Resume', sub: 'Technical builder & communicator.' }),
};

fs.mkdirSync(OUT_DIR, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
const chrome = process.env.CHROME || 'google-chrome';
const only = process.argv.slice(2);

for (const [name, html] of Object.entries(cards)) {
  if (only.length && !only.includes(name)) continue;
  const htmlPath = path.join(tmp, `${name}.html`);
  fs.writeFileSync(htmlPath, html);
  const out = path.join(OUT_DIR, `${name}-${OG_VERSION}.png`);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--window-size=1200,630', '--virtual-time-budget=5000', `--screenshot=${out}`, `file://${htmlPath}`,
  ], { stdio: 'ignore' });
  console.log('wrote', path.relative(ROOT, out));
}
fs.rmSync(tmp, { recursive: true, force: true });
