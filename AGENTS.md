Bilingual (EN/PT) academic site built with Astro, deployed to GitHub Pages at a subpath.

See `README.md` for the content/data workflow: what each `src/data/*.json` file holds, how to import Lattes and Scholar data, and the one-time Pages setup.

## Development

```bash
npm install
astro dev --background       # then: astro dev status | logs | stop
npm run build                # static output in dist/
npm run preview              # serve dist/
npm run refresh:lattes       # needs src/data/lattes/curriculo.xml (hand-exported)
npm run refresh:scholar      # needs `pip install scholarly`, must run from a residential IP
```

Dev server listens on `http://localhost:4321/personal-web-page` — the bare `/` is a 404 by design.

Node `>=22.23.4` (`package.json` engines, the floor Astro 7.5 sets); CI pins exactly `24.12`. Generate `package-lock.json` with the npm that ships with that Node (npm 11): an older npm writes a lockfile that `npm ci` in CI rejects as out of sync.

There is no test suite and no linter — `npm run build` is the only check. It typechecks the `.astro` frontmatter and fails on a broken route or data shape.

## Architecture

**Content is data, code is presentation.** Every rendered string comes from `src/data/*.json`, typed by `src/data/types.ts`. Never hardcode bio or publication text in a component. Nothing is fetched at runtime — the site is fully static, and Scholar/Lattes data only changes when a script writes JSON and someone commits it.

**Prose is bilingual, structure is not.** Prose fields are `{ en, pt }` objects (`I18nText`/`I18nList`); years, DOIs, venues and authors are single-valued. A component picks `field[lang]`.

**One view, two routes.** `src/pages/*.astro` and `src/pages/pt/*.astro` are thin wrappers around a shared component in `src/components/views/`. Locale comes from the URL via `getLangFromUrl()`, not from separate content trees.

**`src/i18n/ui.ts` is the routing and translation hub.** It owns the `routes` map (logical page key → URL segment per language), every UI string, `navOrder`, and the base-path helpers. Adding a page means: a segment pair in `routes`, an entry in `navOrder`, labels in both `ui.en` and `ui.pt`, one view in `src/components/views/`, and two thin page files.

**The deploy base is load-bearing.** The site lives at `/personal-web-page`, not at a domain root. Every internal href and asset must go through `withBase()` or `pathFor()` from `src/i18n/ui.ts`. A hand-written `/foo` works in dev and 404s in production — this is the single most common way to break the site.

**The CV is two pages.** `/cv` (`CvView`) is the academic record — education, patents, supervisions, boards; `/resume` (`ResumeView`) is the professional one — positions and the PDF download. Both mount `ProfileLinks`.

**`experience.json` has no importer.** No source exports it — LinkedIn blocks automated access (HTTP 999) and scraping it breaks their ToS. It is hand-maintained, which also means `refresh:lattes` cannot clobber it.

**`advising.json` is Lattes-only.** Supervisions and examination boards have no Scholar equivalent, so the section on the CV page stays empty until someone exports the Lattes XML and runs `npm run refresh:lattes`. Both that file and `education.json` are written only when the parse yields something, so a failed import never wipes them.

**Import scripts own some fields, humans own others.** `scripts/parse-lattes.mjs` and `scripts/fetch_scholar.py` write into `src/data/`, merging by *normalized title*, so hand-written abstracts, `featured: true` and custom URLs survive a re-import. Entries marked `"source": "manual"` must never have their bibliographic fields clobbered. Scholar is authoritative only for citation counts.

**Empty data is a supported state.** Views hide their section or render a `*.empty` string when a list is empty — `HomeView` skips the whole "Selected …" block, `ProfileLinks` renders only the links with a non-empty URL. Fixtures are not needed to see a page.

Note one non-obvious fallback: `HomeView` treats `featured` as a filter *only if something is featured*, otherwise it shows everything. Un-setting the last `featured: true` in a list therefore changes nothing on the home page — to drop an item from "Selected …", remove the entry.

## Traps

**Editing `src/data/*.json` does not hot-reload.** Astro caches the JSON import; the running dev server keeps serving the old values. Restart it before concluding an edit didn't work.

**Dev and build disagree about the filesystem.** `import.meta.url` inside a component points at the source file in dev and at a bundled chunk during `astro build`, so a relative path check can silently flip. `Hero.astro` resolves the avatar from `process.cwd()` for exactly this reason. Verify anything that touches the filesystem or `public/` with `npm run build` and a grep through `dist/`, never with the dev server alone.

**Lattes XML is ISO-8859-1.** `.gitattributes` pins `*.xml -text` so git never normalizes it, and `parse-lattes.mjs` reads the buffer and decodes from the declared encoding. Reading that file as UTF-8 mangles every accent.

**Scholar cannot run in CI.** No public API, and datacenter IPs get CAPTCHA'd — that is why `deploy.yml` only builds and never refreshes data.

## Deployment

Push to `main`; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages. There is no deploy preview — `npm run build` plus `npm run preview` is the closest local equivalent, and it is the only place subpath bugs surface before production.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
