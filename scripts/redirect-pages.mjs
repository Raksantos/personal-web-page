// Turns the GitHub Pages build in dist/ into redirects to the site's own domain.
// Pages has no 301 rules, so every old URL keeps a page that forwards the visitor.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import config from '../astro.config.mjs';

const target = 'https://rodrigosantos.tech';
const base = (config.base ?? '').replace(/\/+$/, '');

for (const name of readdirSync('dist', { recursive: true })) {
  if (!name.endsWith('.html')) continue;
  const file = join('dist', name);
  const lang = /<html[^>]*\blang="([^"]+)"/.exec(readFileSync(file, 'utf8'))?.[1] ?? 'en';
  const path = name === '404.html' ? '/' : `/${name.replace(/index\.html$/, '')}`;
  // The script also covers addresses without a page, and keeps ?query and #hash.
  writeFileSync(
    file,
    `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<title>Rodrigo Santos da Silva</title>
<link rel="canonical" href="${target}${path}">
<script>location.replace(${JSON.stringify(target)} + location.pathname.replace(${JSON.stringify(base)}, '') + location.search + location.hash)</script>
<meta http-equiv="refresh" content="1; url=${target}${path}">
<a href="${target}${path}">${target}${path}</a>
</html>
`,
  );
}
for (const name of readdirSync('dist')) {
  if (name === '_astro' || name.startsWith('sitemap')) rmSync(join('dist', name), { recursive: true });
}
