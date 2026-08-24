// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo is Raksantos/personal-web-page (not Raksantos.github.io), so the site is
// served from a subpath. Every internal link/asset must go through `base`.
export default defineConfig({
  site: 'https://raksantos.github.io',
  base: '/personal-web-page',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
});
