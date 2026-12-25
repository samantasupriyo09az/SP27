import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Puts the loading screen (src/splash.html) into index.html, and moves the site's own CSS and JS
// below it, so the browser can draw the loading screen before it downloads anything else.
const MARK = '<!--app-->';
const splash = () => ({
  name: 'splash',
  enforce: 'post',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace('<!--splash-->', () => readFileSync(new URL('./src/splash.html', import.meta.url), 'utf8') + MARK),
  },
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const page = bundle['index.html'];
      if (!page) return;
      const cut = String(page.source).indexOf('</head>');
      let head = String(page.source);
      let end = head.lastIndexOf('</head>', head.indexOf('<div id="sp-preloader"'));
      if (end < 0) end = cut;
      const rest = head.slice(end);
      head = head.slice(0, end);
      const moved = [];
      const take = (re) => { head = head.replace(re, (tag) => { moved.push(tag); return ''; }); };
      take(/<link rel="stylesheet"[^>]*>/g);
      take(/<style rel="stylesheet"[^>]*>[\s\S]*?<\/style>/g);
      take(/<script type="module"[^>]*>[\s\S]*?<\/script>/g);
      page.source = head + rest.replace(MARK, () => moved.join('\n'));
    },
  },
});

// `npm run build`        -> normal multi-file build in dist/ (for hosting)
// `npm run build:single` -> one self-contained index.html in dist-single/ (for previews)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [react(), viteSingleFile(), splash()] : [react(), splash()],
  build: mode === 'single'
    ? { outDir: 'dist-single', assetsInlineLimit: 100000000 }
    : { outDir: 'dist' },
}));
