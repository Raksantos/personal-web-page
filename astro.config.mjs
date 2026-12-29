// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { mathPlugin } from './src/lib/satteri-math.mjs';

// Addresses from when English was at the root; src/pages/[...moved].astro forwards them.
const base = process.env.SITE_BASE ?? '/personal-web-page';
const isMoved = (/** @type {string} */ page) =>
  /^\/?(pt|courses|publications|resume)(\/|$)/.test(
    new URL(page).pathname.slice(base.replace(/\/+$/, '').length),
  );

// Defaults target GitHub Pages, which serves this repo from a subpath. The VPS
// build overrides both: SITE_URL=https://rodrigosantos.tech SITE_BASE=/
// Either way, every internal link/asset must go through `base`.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://raksantos.github.io',
  base,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Only `$$…$$` is math: a single `$` would swallow prices (R$ 10) and
    // spreadsheet references ($A$1), both common in the lessons.
    processor: satteri({
      features: { math: { singleDollarTextMath: false } },
      mdastPlugins: [mathPlugin],
    }),
    shikiConfig: { themes: { light: 'github-light-default', dark: 'github-dark-default' } },
  },
  integrations: [sitemap({ filter: (page) => !isMoved(page) })],
});
