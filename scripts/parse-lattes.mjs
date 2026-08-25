#!/usr/bin/env node
/**
 * Parse a Lattes CV export into src/data/publications.json + education.json.
 *
 * How to get the input:
 *   1. Open your Lattes CV (lattes.cnpq.br)
 *   2. "Exportar" -> "Exportar CV para XML" -> download the .zip
 *   3. Unzip it and put curriculo.xml at src/data/lattes/curriculo.xml
 *
 * Then: npm run refresh:lattes
 *
 * Entries are merged by normalized title, so hand-written fields (abstract
 * translations, `featured`, custom URLs) survive a re-import.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { XMLParser } from 'fast-xml-parser';

const root = new URL('../', import.meta.url);
const xmlPath = new URL('src/data/lattes/curriculo.xml', root);
const publicationsPath = new URL('src/data/publications.json', root);
const educationPath = new URL('src/data/education.json', root);
const advisingPath = new URL('src/data/advising.json', root);

if (!existsSync(xmlPath)) {
  console.error(`Lattes XML not found at ${fileURLToPath(xmlPath)}`);
  console.error('Export it from lattes.cnpq.br ("Exportar CV para XML") and unzip it there.');
  process.exit(1);
}

// Lattes exports are ISO-8859-1. Decoding as UTF-8 mangles every accent.
const raw = readFileSync(xmlPath);
const declared = /encoding=["']([^"']+)["']/i.exec(raw.subarray(0, 200).toString('latin1'))?.[1];
const encoding = (declared ?? 'iso-8859-1').toLowerCase();
const xml = new TextDecoder(encoding.includes('utf') ? 'utf-8' : 'iso-8859-1').decode(raw);

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  parseAttributeValue: false,
  trimValues: true,
});
const doc = parser.parse(xml);

const asArray = (value) =>
  value === undefined || value === null ? [] : Array.isArray(value) ? value : [value];
const attr = (node, name) => (node ? String(node[`@${name}`] ?? '') : '');
const toYear = (value) => {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) ? parsed : 0;
};

function normalizeTitle(title) {
  return String(title)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function slug(title, year) {
  const base = normalizeTitle(title).split(' ').filter(Boolean).slice(0, 6).join('-');
  return `${year || 'nd'}-${base}`.slice(0, 80);
}

function authorsOf(node) {
  return asArray(node?.['AUTORES'])
    .map((author) => ({
      name: attr(author, 'NOME-PARA-CITACAO').split(';')[0] || attr(author, 'NOME-COMPLETO-DO-AUTOR'),
      order: toYear(attr(author, 'ORDEM-DE-AUTORIA')),
    }))
    .sort((a, b) => a.order - b.order)
    .map((author) => author.name)
    .filter(Boolean);
}

const cv = doc['CURRICULO-VITAE'] ?? {};
const production = cv['PRODUCAO-BIBLIOGRAFICA'] ?? {};
const parsed = [];

for (const article of asArray(production['ARTIGOS-PUBLICADOS']?.['ARTIGO-PUBLICADO'])) {
  const basics = article['DADOS-BASICOS-DO-ARTIGO'];
  const detail = article['DETALHAMENTO-DO-ARTIGO'];
  const title = attr(basics, 'TITULO-DO-ARTIGO');
  if (!title) continue;
  parsed.push({
    title,
    year: toYear(attr(basics, 'ANO-DO-ARTIGO')),
    venue: attr(detail, 'TITULO-DO-PERIODICO-OU-REVISTA'),
    type: 'journal',
    doi: attr(basics, 'DOI'),
    url: attr(basics, 'HOME-PAGE-DO-TRABALHO'),
    authors: authorsOf(article),
  });
}

for (const work of asArray(production['TRABALHOS-EM-EVENTOS']?.['TRABALHO-EM-EVENTOS'])) {
  const basics = work['DADOS-BASICOS-DO-TRABALHO'];
  const detail = work['DETALHAMENTO-DO-TRABALHO'];
  const title = attr(basics, 'TITULO-DO-TRABALHO');
  if (!title) continue;
  parsed.push({
    title,
    year: toYear(attr(basics, 'ANO-DO-TRABALHO')),
    venue: attr(detail, 'NOME-DO-EVENTO') || attr(detail, 'TITULO-DOS-ANAIS-OU-PROCEEDINGS'),
    type: 'conference',
    doi: attr(basics, 'DOI'),
    url: attr(basics, 'HOME-PAGE-DO-TRABALHO'),
    authors: authorsOf(work),
  });
}

for (const chapter of asArray(
  production['LIVROS-E-CAPITULOS']?.['CAPITULOS-DE-LIVROS-PUBLICADOS']?.['CAPITULO-DE-LIVRO-PUBLICADO'],
)) {
  const basics = chapter['DADOS-BASICOS-DO-CAPITULO'];
  const detail = chapter['DETALHAMENTO-DO-CAPITULO'];
  const title = attr(basics, 'TITULO-DO-CAPITULO-DO-LIVRO');
  if (!title) continue;
  parsed.push({
    title,
    year: toYear(attr(basics, 'ANO')),
    venue: attr(detail, 'TITULO-DO-LIVRO'),
    type: 'chapter',
    doi: attr(basics, 'DOI'),
    url: attr(basics, 'HOME-PAGE-DO-TRABALHO'),
    authors: authorsOf(chapter),
  });
}

const existing = JSON.parse(readFileSync(publicationsPath, 'utf-8'));
const byTitle = new Map(existing.map((pub) => [normalizeTitle(pub.title), pub]));

// Drop the shipped placeholder once real data arrives.
if (parsed.length > 0) {
  for (const [key, pub] of byTitle) {
    if (String(pub.id).startsWith('placeholder-')) byTitle.delete(key);
  }
}

let added = 0;
let updated = 0;
for (const pub of parsed) {
  const key = normalizeTitle(pub.title);
  const prev = byTitle.get(key);
  if (prev) {
    updated += 1;
    byTitle.set(key, {
      ...prev,
      title: pub.title,
      authors: pub.authors.length > 0 ? pub.authors : prev.authors,
      year: pub.year || prev.year,
      venue: pub.venue || prev.venue,
      type: prev.source === 'manual' ? prev.type : pub.type,
      doi: pub.doi || prev.doi,
      url: prev.url || pub.url,
      source: prev.source === 'manual' ? 'manual' : 'lattes',
    });
  } else {
    added += 1;
    byTitle.set(key, {
      id: slug(pub.title, pub.year),
      title: pub.title,
      authors: pub.authors,
      year: pub.year,
      venue: pub.venue,
      type: pub.type,
      doi: pub.doi,
      url: pub.url,
      featured: false,
      abstract: { en: '', pt: '' },
      source: 'lattes',
    });
  }
}

const merged = [...byTitle.values()].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
writeFileSync(publicationsPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf-8');

const formation = cv['DADOS-GERAIS']?.['FORMACAO-ACADEMICA-TITULACAO'] ?? {};
const degreeLabels = {
  'ENSINO-MEDIO-SEGUNDO-GRAU': { en: 'Secondary / technical education', pt: 'Ensino Médio / Técnico' },
  'GRADUACAO': { en: 'BSc', pt: 'Graduação' },
  'ESPECIALIZACAO': { en: 'Specialization', pt: 'Especialização' },
  'MESTRADO': { en: 'MSc', pt: 'Mestrado' },
  'DOUTORADO': { en: 'PhD', pt: 'Doutorado' },
  'POS-DOUTORADO': { en: 'Postdoc', pt: 'Pós-doutorado' },
};

/** First own attribute whose name matches, e.g. NOME-COMPLETO-DO-ORIENTADOR. */
const pickAttr = (node, pattern) => {
  const key = Object.keys(node ?? {}).find(
    (name) => name.startsWith('@') && pattern.test(name.slice(1)) && String(node[name]).trim(),
  );
  return key ? String(node[key]).trim() : '';
};

const education = [];
for (const [tag, label] of Object.entries(degreeLabels)) {
  for (const node of asArray(formation[tag])) {
    const course = attr(node, 'NOME-CURSO');
    education.push({
      degree: {
        en: course ? `${label.en} — ${course}` : label.en,
        pt: course ? `${label.pt} — ${course}` : label.pt,
      },
      institution: attr(node, 'NOME-INSTITUICAO'),
      start: toYear(attr(node, 'ANO-DE-INICIO')) || null,
      end: toYear(attr(node, 'ANO-DE-CONCLUSAO')) || null,
      title: pickAttr(node, /TITULO-D[AO]-(DISSERTACAO|TESE)|^TITULO$/),
      advisor: pickAttr(node, /NOME-COMPLETO-DO-ORIENTADOR/),
      coadvisor: pickAttr(node, /NOME-COMPLETO-DO-CO-?ORIENTADOR/),
      source: 'lattes',
    });
  }
}

if (education.length > 0) {
  education.sort((a, b) => (b.start ?? 0) - (a.start ?? 0));
  writeFileSync(educationPath, `${JSON.stringify(education, null, 2)}\n`, 'utf-8');
}

// --- Supervisions and examination boards -----------------------------------
//
// Lattes nests these several levels deep and names the tags differently per
// degree (…-PARA-MESTRADO, …-DE-GRADUACAO, OUTRAS-ORIENTACOES-CONCLUIDAS with a
// NATUREZA attribute, and so on). Rather than hardcode every path, walk the
// whole document and match tag names by pattern, then read attributes by
// suffix — an export that spells a tag slightly differently still lands.

const SUPERVISION_DONE = /^(ORIENTACOES-CONCLUIDAS-PARA-|OUTRAS-ORIENTACOES-CONCLUIDAS$)/;
const SUPERVISION_ONGOING = /^(ORIENTACAO-EM-ANDAMENTO-DE-|OUTRAS-ORIENTACOES-EM-ANDAMENTO$)/;
const BOARD = /^PARTICIPACAO-EM-BANCA-(DE|JULGADORA)/;

const levelLabels = [
  [/DOUTORADO/, { en: 'PhD thesis', pt: 'Doutorado' }],
  [/MESTRADO/, { en: "Master's dissertation", pt: 'Mestrado' }],
  [/QUALIFICACAO/, { en: 'Qualifying exam', pt: 'Exame de qualificação' }],
  [/CONCLUSAO[-_]DE[-_]CURSO|GRADUACAO|MONOGRAFIA|TCC/, { en: 'Undergraduate thesis (TCC)', pt: 'TCC (graduação)' }],
  [/INICIACAO/, { en: 'Undergraduate research', pt: 'Iniciação científica' }],
  [/ESPECIALIZACAO|APERFEICOAMENTO/, { en: 'Specialization', pt: 'Especialização' }],
  [/POS-DOUTORADO/, { en: 'Postdoc', pt: 'Pós-doutorado' }],
];

function levelFrom(...hints) {
  const haystack = hints.filter(Boolean).join(' ').toUpperCase();
  for (const [pattern, label] of levelLabels) {
    if (pattern.test(haystack)) return label;
  }
  return null;
}

/** Every @attribute on a node and on its direct children, in one flat bag. */
function attributeBag(node) {
  const bag = {};
  const collect = (candidate) => {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return;
    for (const [key, value] of Object.entries(candidate)) {
      if (key.startsWith('@') && typeof value !== 'object') bag[key.slice(1)] = String(value);
    }
  };
  collect(node);
  for (const child of Object.values(node ?? {})) collect(child);
  return bag;
}

const pick = (bag, pattern) => {
  const key = Object.keys(bag).find((name) => pattern.test(name) && bag[name].trim());
  return key ? bag[key].trim() : '';
};

const advising = [];
const seenAdvising = new Set();

function collectAdvising(node, tag) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) collectAdvising(item, tag);
    return;
  }

  const kind = SUPERVISION_DONE.test(tag) || SUPERVISION_ONGOING.test(tag) ? 'supervision' : BOARD.test(tag) ? 'board' : null;
  if (kind) {
    const bag = attributeBag(node);
    const title = pick(bag, /TITULO/);
    if (title) {
      const nature = pick(bag, /NATUREZA|^TIPO/);
      const level = levelFrom(tag, nature);
      const year = toYear(pick(bag, /^ANO/)) || null;
      // Lattes says ORIENTADO, ORIENTANDO or CANDIDATO depending on the tag.
      const student = pick(bag, /NOME-DO-(ORIENTA|CANDIDATO|ALUNO)/);
      const key = `${kind}|${normalizeTitle(title)}|${normalizeTitle(student)}`;
      if (!seenAdvising.has(key)) {
        seenAdvising.add(key);
        advising.push({
          id: slug(`${kind}-${title}`, year ?? 0),
          kind,
          level: level ?? { en: 'Other', pt: 'Outra' },
          title,
          student,
          institution: pick(bag, /NOME-(D[AO]-)?INSTITUICAO/),
          year,
          status: SUPERVISION_ONGOING.test(tag) ? 'ongoing' : 'completed',
          source: 'lattes',
        });
      }
    }
  }

  // Containers share the entry prefixes, so keep descending regardless.
  for (const [childTag, child] of Object.entries(node)) {
    if (!childTag.startsWith('@')) collectAdvising(child, childTag);
  }
}

collectAdvising(cv, 'CURRICULO-VITAE');

// Same guard as education: never let a partial parse wipe existing entries.
if (advising.length > 0) {
  advising.sort(
    (a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title),
  );
  writeFileSync(advisingPath, `${JSON.stringify(advising, null, 2)}\n`, 'utf-8');
}

const supervisions = advising.filter((item) => item.kind === 'supervision').length;

console.log(
  `Lattes (${encoding}): ${parsed.length} publications parsed — ${added} new, ${updated} updated; ` +
    `${education.length} education entries; ` +
    `${supervisions} supervisions and ${advising.length - supervisions} board participations.`,
);
