// Post-build checks on dist/: internal links resolve, and no draft was published.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import config from '../astro.config.mjs';

const dist = 'dist';
const content = 'src/content/courses';
const base = `/${(config.base ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const errors = [];

const walk = (dir) => readdirSync(dir, { recursive: true }).map((name) => join(dir, name));
const isFile = (path) => existsSync(path) && statSync(path).isFile();

const pages = walk(dist).filter((path) => path.endsWith('.html'));
if (pages.length === 0) errors.push('dist/ has no pages: run `npm run build` first');

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^([a-z][a-z+.-]*:|\/\/|#|$)/i.test(raw)) continue;
    const path = decodeURIComponent(raw.replaceAll('&amp;', '&').split(/[?#]/)[0]);
    const inBase = `${path}/`.startsWith(base);
    const target = join(dist, path.slice(base.length));
    if (!inBase || !(isFile(target) || isFile(join(target, 'index.html')))) {
      errors.push(`${relative(dist, page)}: broken link ${raw}`);
    }
  }
}

for (const file of walk(content).filter((path) => path.endsWith('.md'))) {
  const frontmatter = readFileSync(file, 'utf8').split(/^---\s*$/m)[1] ?? '';
  if (!/^draft:\s*true\b/m.test(frontmatter)) continue;
  const route = relative(content, file).replace('/lessons/', '/').replace(/(\/index)?\.md$/, '');
  for (const root of ['disciplinas', 'en/courses', 'courses', 'pt/disciplinas']) {
    if (existsSync(join(dist, root, route, 'index.html'))) errors.push(`draft published: ${root}/${route}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages checked: links resolve, no drafts published.`);
