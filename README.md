# Personal web page

Bilingual (EN/PT) academic site for Rodrigo Santos da Silva, built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live: https://raksantos.github.io/personal-web-page

## Local development

```bash
npm install
npm run dev      # http://localhost:4321/personal-web-page
npm run build    # static output in dist/
npm run preview
```

## Where the content lives

Everything the site renders comes from `src/data/`. Pages never fetch anything at
runtime — no external service is contacted when a visitor loads the page.

| File | What it holds | Who writes it |
|---|---|---|
| `profile.json` | Name, headline, tagline, affiliations, bio, interests, profile links | You |
| `publications.json` | Publication list | Lattes + Scholar scripts, plus hand edits |
| `education.json` | Degrees | Lattes script |
| `advising.json` | Thesis supervisions and examination boards | Lattes script |
| `experience.json` | Professional and research positions | You |
| `patents.json` | Patents and registered software | You |
| `research.json` | Research question, current lines, other areas | You |
| `projects.json` | Registered software and institutional projects | You |
| `metrics.json` | Citations, h-index, i10 | Scholar script |

Prose fields are bilingual objects: `{ "en": "...", "pt": "..." }`. Structural
fields (year, DOI, venue, authors) are single-valued. `src/data/types.ts` documents
the full shape.

### Getting started checklist

1. Fill `links` in `src/data/profile.json` (Scholar, Lattes, ResearchGate, LinkedIn, ORCID).
2. Rewrite `bio`, `headline`, `affiliation` and `interests` in both languages.
3. Drop a photo in `public/` and set `avatar` in `profile.json`. Use a 480×600 WebP;
   if the file is missing the page shows no photo.
4. Optional: drop a CV PDF in `public/` and set `cv` in `profile.json`.
5. Import your publications (below).

## Importing data

### Lattes — `npm run refresh:lattes`

1. Open your Lattes CV at lattes.cnpq.br
2. **Exportar → Exportar CV para XML** → download the `.zip`
3. Unzip it and put `curriculo.xml` at `src/data/lattes/curriculo.xml`
4. `npm run refresh:lattes`

This fills `publications.json` (journal articles, conference papers, book chapters),
`education.json`, and `advising.json` (supervisions and examination boards, including
TCC). The advising walker matches Lattes tags by pattern rather than by exact path,
so an export that names a tag slightly differently still lands. Entries are merged by normalized title, so anything you wrote
by hand — abstract translations, `featured: true`, custom URLs — survives a re-import.
The XML is ISO-8859-1; the script decodes it explicitly so accents come out right.

### Google Scholar — `npm run refresh:scholar`

```bash
pip install scholarly
npm run refresh:scholar
```

Updates `metrics.json` (citations, h-index, i10) and adds citation counts to
publications. **Run it locally, from your own IP.** Scholar has no public API and
blocks datacenter ranges, which is why this is not in the CI workflow — a GitHub
Actions runner will get rate-limited or CAPTCHA'd. Commit the regenerated JSON.

### ResearchGate and LinkedIn

Neither offers a usable API (ResearchGate is Cloudflare-fronted; LinkedIn requires
partner approval, and scraping breaks their ToS). They are rendered as outbound
links from `profile.json` — write the corresponding summary text into `bio` by hand.

### Adding something manually

Add an object to `publications.json` or `projects.json` with `"source": "manual"`.
The import scripts never overwrite the bibliographic fields of a `manual` entry.

### Curating publications

These fields are yours; the import scripts keep them:

- `featured: true` puts the entry on the home page.
- `topics` feeds the topic filter and the related list on the research page: `reinforcement`,
  `multiagent`, `education`, `health` or `systems`. New imports arrive without it. A new topic
  needs an entry in `src/data/types.ts`, labels in `src/i18n/ui.ts` and a place in `PublicationFilters.astro`.
- `abstract` shows as an expandable panel. If only one language exists, the other page shows it with a note.
- `pdf` and `code` add links to the entry.

If your name appears with a new spelling, add it to `authorNames` in `profile.json` to have it highlighted.

### Projects

Each entry in `projects.json` has a `group` (`registered` or `institutional`), bilingual `title` and
`summary`, and optional `organization`, `role`, `technologies` and `links`. `patents` and `publications` list
ids from those files; an unknown id fails the build. `featured: true` puts it on the home page.

## Deployment

Push to `main` — `.github/workflows/deploy.yml` builds and publishes.

**One-time setup:** repo **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.

The site is served from a subpath (`/personal-web-page`), so `base` is set in
`astro.config.mjs` and every internal link goes through the `withBase()` /
`pathFor()` helpers in `src/i18n/ui.ts`. Never hand-write an absolute `/foo` href —
it works locally and 404s in production.

## Adding a page

1. Add a segment pair to `routes` in `src/i18n/ui.ts` (and to `navOrder` for the nav).
2. Add the labels to both `ui.en` and `ui.pt`.
3. Create the view in `src/components/views/` and two thin route files:
   `src/pages/<slug-pt>.astro` and `src/pages/en/<slug>.astro`.

Portuguese is the default language and sits at the root; English sits under `/en`. The old
addresses (`/pt/…`, `/publications`…) forward to the new ones.

The CV is split in two: `/cv` (`/en/cv`) is the academic record (education, patents,
supervisions, examination boards, Lattes link) and `/curriculo-profissional` (`/en/resume`) is the professional
one (positions held, PDF download).

## Resume PDF

The download on the resume page is `public/RodrigoSantosSilva-CV.pdf`, generated from
`resume/resume.html`. Edit the HTML and run `npm run resume` (needs Google Chrome).
The file is public: keep home address and phone number out of it.

## Disciplinas e aulas

Cada disciplina é uma pasta em `src/content/courses/`; o nome da pasta vira o endereço.

```
src/content/courses/informatica-aplicada/
  index.md                 # dados da disciplina; o corpo é a ementa
  lessons/planilhas.md     # uma aula: /disciplinas/informatica-aplicada/planilhas
```

**Publicar uma aula:** crie o arquivo em `lessons/` e dê push em `main` (ou edite direto pelo site do GitHub). O deploy é automático; se algo estiver errado, ele para e a versão anterior continua no ar.

```markdown
---
title: "Planilhas: fórmulas"
order: 2                   # posição na lista
summary: Uma frase sobre a aula.
date: 2026-03-09           # opcional, sem aspas
draft: true                # opcional: só aparece no `astro dev`
materials:                 # opcional
  - { title: Slides, kind: slides, url: aulas/planilhas.pdf }   # arquivo em public/aulas/
  - { title: Vídeo, kind: video, url: "https://..." }
---

Notas em Markdown. Fórmulas entre `$$`.
```

`kind`: `slides`, `exercise`, `video`, `reading`, `file` ou `link`. Todos os campos de disciplina estão em `src/content/courses/exemplo/`, que nunca é publicado.

O repositório é público: rascunhos ficam visíveis no GitHub. Não coloque gabaritos, notas nem dados de alunos.
