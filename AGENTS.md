## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## This project

Bilingual (EN/PT) academic site. See `README.md` for the data workflow.

- All rendered content comes from `src/data/*.json`. Never hardcode bio/publication text in a component.
- The site deploys to a **subpath** (`/personal-web-page`). Use `withBase()` / `pathFor()` from `src/i18n/ui.ts` for every internal href and asset — a bare `/foo` builds fine locally and 404s in production.
- Pages under `src/pages/` are thin wrappers; the actual markup lives in `src/components/views/`, shared by both locales.
- Adding a route means: `routes` + `navOrder` + labels in `src/i18n/ui.ts`, one view, two page files.
- `scripts/parse-lattes.mjs` and `scripts/fetch_scholar.py` write into `src/data/`. They merge by normalized title and must not clobber entries with `"source": "manual"`.
