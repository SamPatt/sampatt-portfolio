import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import markdown from 'vite-plugin-markdown';
import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import footnote from 'markdown-it-footnote';
import { generateContentIndexes } from './scripts/generate-content-index.js';

function createMarkdownRenderer() {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
    breaks: true,
  })
    .use(anchor, {
      permalink: false,
      slugify: (s) =>
        s
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      tabIndex: false,
    })
    .use(footnote);

  md.renderer.rules.footnote_caption = (tokens, idx) => {
    let n = Number(tokens[idx].meta.id + 1).toString();
    if (tokens[idx].meta.subId > 0) n += `:${tokens[idx].meta.subId}`;
    return n;
  };

  md.renderer.rules.footnote_ref = (tokens, idx, options, env, slf) => {
    const id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
    const caption = slf.rules.footnote_caption(tokens, idx, options, env, slf);
    let refid = id;
    if (tokens[idx].meta.subId > 0) refid += `:${tokens[idx].meta.subId}`;
    return `<sup><a href="#fn${id}" id="fnref${refid}" class="footnote-ref">${caption}</a></sup>`;
  };

  md.renderer.rules.footnote_block_open = () =>
    '<section class="footnotes"><h2>References</h2><ol class="footnotes-list">\n';

  md.renderer.rules.footnote_block_close = () => '</ol></section>\n';

  return md;
}

function contentIndexPlugin() {
  return {
    name: 'generate-content-index',
    buildStart() {
      generateContentIndexes();
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    contentIndexPlugin(),
    react(),
    markdown.plugin({
      mode: ['html', 'toc', 'frontmatter'],
      markdownIt: createMarkdownRenderer(),
    }),
  ],
});
