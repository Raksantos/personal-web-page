Bilingual (EN/PT) academic site built with Astro, deployed to GitHub Pages at a subpath.

See `README.md` for the content/data workflow: what each `src/data/*.json` file holds, how to import Lattes and Scholar data, and the one-time Pages setup.

## Development

```bash
npm install
astro dev --background       # then: astro dev status | logs | stop
npm run build                # static output in dist/
npm run check                # after build: internal links resolve, no draft published
npm run preview              # serve dist/
npm run refresh:lattes       # needs src/data/lattes/curriculo.xml (hand-exported)
npm run refresh:scholar      # needs `pip install scholarly`, must run from a residential IP
```

Dev server listens on `http://localhost:4321/personal-web-page` — the bare `/` is a 404 by design.

Node `>=22.23.4` (`package.json` engines, the floor Astro 7.5 sets); CI pins exactly `24.12`. Generate `package-lock.json` with the npm that ships with that Node (npm 11): an older npm writes a lockfile that `npm ci` in CI rejects as out of sync.

There is no test suite and no linter — `npm run build && npm run check` is the whole verification, and CI runs exactly that. The build fails on a broken route or an invalid course/lesson; `scripts/check-dist.mjs` then fails on a dead internal link or a published draft.

## Architecture

**Content is data, code is presentation.** Every rendered string comes from `src/data/*.json`, typed by `src/data/types.ts` — except courses and lessons, which are Markdown (below). Never hardcode bio or publication text in a component. Nothing is fetched at runtime — the site is fully static, and Scholar/Lattes data only changes when a script writes JSON and someone commits it.

**Prose is bilingual, structure is not.** Prose fields are `{ en, pt }` objects (`I18nText`/`I18nList`); years, DOIs, venues and authors are single-valued. A component picks `field[lang]`.

**One view, two routes.** `src/pages/*.astro` (Portuguese, the default, at the root) and `src/pages/en/*.astro` are thin wrappers around a shared component in `src/components/views/`. Locale comes from the URL via `getLangFromUrl()`, not from separate content trees. `src/pages/[...moved].astro` forwards the addresses from when English was at the root and Portuguese under `/pt`; a page added since then needs no entry there, but its English segment must not reuse the root address of another page.

**Courses and lessons are Markdown collections.** `src/content/courses/<course>/index.md` is a course (its body is the syllabus) and `<course>/lessons/<lesson>.md` a lesson; schemas live in `src/content.config.ts` and are strict, so a misspelled field fails the build. Lessons exist in Portuguese only: the English course page shows just the summary, and lesson pages pass `alternate` to `Base` so the language switch lands there. Always read them through `src/lib/courses.ts`, which hides `draft: true` outside `astro dev`. The `exemplo` course is a permanent draft that doubles as the template.

**Theme.** An inline script in `Base.astro` sets `html[data-theme]` before paint; `global.css` defines the tokens once per theme. Do not add `prefers-color-scheme` queries in components. Hex values live only in `global.css`. Each area has one accent (`--research`, `--publications`, `--teaching`); a `.tone-*` class on an ancestor sets `--tone`, which badges, links and cards pick up. The home page passes `bleed` to `Base` and is about the person; lessons appear only under a course.

**Publications go through `src/lib/publications.ts`.** Sorting, `featured`, BibTeX, DOI links, JSON-LD and the highlight of the owner's name live there. The highlight matches the exact spellings in `authorNames` (`profile.json`), never a substring, because several co-authors are also "Silva". A list cut by Scholar ends in "…": it becomes `and others` in BibTeX and is dropped from JSON-LD.

**JavaScript only enhances.** Filters, the menu, the theme button and the hero animation work from `html.js`; mark controls that need script with `js-only`. Motion is CSS only, so the `prefers-reduced-motion` block in `global.css` can stop all of it.

**SEO lives in `Base.astro`.** Canonical, hreflang and Open Graph come from there. Pass `translated={false}` when `alternate` is only the nearest page (lessons), `noindex` for pages outside the index, and `jsonLd` for schema.org data.

**`src/i18n/ui.ts` is the routing and translation hub.** It owns the `routes` map (logical page key → URL segment per language), every UI string, `navOrder`, and the base-path helpers. Adding a page means: a segment pair in `routes`, an entry in `navOrder`, labels in both `ui.en` and `ui.pt`, one view in `src/components/views/`, and two thin page files.

**The deploy base is load-bearing.** The site lives at `/personal-web-page`, not at a domain root. Every internal href and asset must go through `withBase()` or `pathFor()` from `src/i18n/ui.ts`. A hand-written `/foo` works in dev and 404s in production — this is the single most common way to break the site.

**The CV is two pages.** `/cv` (`CvView`) is the academic record — education, patents, supervisions, boards; `/curriculo-profissional` (`ResumeView`, `/en/resume`) is the professional one — positions and the PDF download. Both mount `ProfileLinks` and `CvTabs`; the nav shows a single CV item, so `resume` is not in `navOrder`.

**`experience.json` has no importer.** No source exports it — LinkedIn blocks automated access (HTTP 999) and scraping it breaks their ToS. It is hand-maintained, which also means `refresh:lattes` cannot clobber it.

**`advising.json` is Lattes-only.** Supervisions and examination boards have no Scholar equivalent, so the section on the CV page stays empty until someone exports the Lattes XML and runs `npm run refresh:lattes`. Both that file and `education.json` are written only when the parse yields something, so a failed import never wipes them.

**Import scripts own some fields, humans own others.** `scripts/parse-lattes.mjs` and `scripts/fetch_scholar.py` write into `src/data/`, merging by *normalized title*, so hand-written abstracts, `featured: true` and custom URLs survive a re-import. Entries marked `"source": "manual"` must never have their bibliographic fields clobbered. Scholar is authoritative only for citation counts.

**Empty data is a supported state.** Views hide their section or render a `*.empty` string when a list is empty — `HomeView` skips the whole "Selected …" block, `ProfileLinks` renders only the links with a non-empty URL. Fixtures are not needed to see a page.

Every publication with `featured: true` shows on the home page. If none has it, the three most recent show instead.

## Traps

**`animation` needs its name in the same declaration.** The CSS minifier rewrites `animation: 12s linear infinite` to `none`, so a separate `animation-name` runs in dev and stands still in production.

**The site mark exists twice.** `public/favicon.svg` and `src/components/ui/Mark.astro` hold the same drawing; `favicon.ico`, `apple-touch-icon.png` and `og.png` are exports of it.

**Editing `src/data/*.json` does not hot-reload.** Astro caches the JSON import; the running dev server keeps serving the old values. Restart it before concluding an edit didn't work.

**Dev and build disagree about the filesystem.** `import.meta.url` inside a component points at the source file in dev and at a bundled chunk during `astro build`, so a relative path check can silently flip. `Hero.astro` resolves the avatar from `process.cwd()` for exactly this reason. Verify anything that touches the filesystem or `public/` with `npm run build` and a grep through `dist/`, never with the dev server alone.

**Links inside a lesson body get no base path.** Put files in the `materials` frontmatter, which goes through `withBase()`; use relative paths for images. `npm run check` catches a hand-written `/foo`.

**Math is `$$…$$` only.** Single `$` is disabled because lessons contain `R$ 10` and `$A$1`. KaTeX emits MathML at build time, so there is no math CSS to load.

**Lattes XML is ISO-8859-1.** `.gitattributes` pins `*.xml -text` so git never normalizes it, and `parse-lattes.mjs` reads the buffer and decodes from the declared encoding. Reading that file as UTF-8 mangles every accent.

**Scholar cannot run in CI.** No public API, and datacenter IPs get CAPTCHA'd — that is why `deploy.yml` only builds and never refreshes data.

## Deployment

Push to `main`; `.github/workflows/deploy.yml` builds, checks and publishes. Every other branch and every PR runs `ci.yml`: same build and check, no publishing.

The repository variable `VPS_DEPLOY` picks the target. Unset, GitHub Pages serves the site from `/personal-web-page`. Set to `true`, the site is built with `SITE_URL=https://rodrigosantos.tech SITE_BASE=/` and sent to the VPS, while Pages only redirects (`scripts/redirect-pages.mjs`). `npm run build` plus `npm run preview` is the closest local equivalent; test both bases when touching links.

`infra/` holds the VPS side: `setup-vps.sh` (one-time, as root), `receive-site.sh` (the only command the deploy key can run; publishes a tarball atomically and keeps five releases) and the Caddy site file. The Caddy instance belongs to another app on the same VPS, which imports `/srv/sites/*.caddy`: always `caddy validate` before `caddy reload`, because an invalid file there takes that app down too. Never write the VPS hostname in this repo, it is public.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
