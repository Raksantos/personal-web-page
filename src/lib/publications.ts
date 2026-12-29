import profile from '../data/profile.json';
import data from '../data/publications.json';
import type { Publication } from '../data/types';

/** Newest first. */
export const publications = [...(data as Publication[])].sort(
  (a, b) => b.year - a.year || a.title.localeCompare(b.title),
);

/** `featured` wins; if nothing is featured, the three most recent. */
export const featuredPublications = publications.some((p) => p.featured)
  ? publications.filter((p) => p.featured)
  : publications.slice(0, 3);

// Scholar leaves footnote marks in names ("RS da Silva¹") and cuts long lists with "…".
const clean = (author: string) => author.replace(/[¹²³*]+$/, '').trim();
const isCut = (author: string) => clean(author) === '…';
const own = new Set(profile.authorNames.map((name) => name.toLowerCase()));

/** Exact spellings only: a match on "Silva" would also mark co-authors. */
export const isOwner = (author: string): boolean => own.has(clean(author).toLowerCase());

export const doiUrl = (pub: Publication): string =>
  !pub.doi || pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`;

export const primaryLink = (pub: Publication): string => doiUrl(pub) || pub.url;

export const isScholarRecord = (url: string): boolean => url.includes('scholar.google.');

const tex = (text: string) => text.replace(/[&%$#_]/g, '\\$&');

const bibKinds: Record<Publication['type'], { entry: string; venue: string }> = {
  journal: { entry: 'article', venue: 'journal' },
  conference: { entry: 'inproceedings', venue: 'booktitle' },
  chapter: { entry: 'incollection', venue: 'booktitle' },
  preprint: { entry: 'misc', venue: 'howpublished' },
  thesis: { entry: 'misc', venue: 'howpublished' },
  other: { entry: 'misc', venue: 'howpublished' },
};

export function bibtex(pub: Publication): string {
  const { entry, venue } = bibKinds[pub.type];
  const authors = pub.authors.map((name) => (isCut(name) ? 'others' : tex(clean(name)))).join(' and ');
  const link = primaryLink(pub);
  const fields = [
    ['title', `{${tex(pub.title)}}`],
    ['author', authors],
    [venue, tex(pub.venue)],
    ['year', String(pub.year)],
    ['doi', pub.doi],
    ['url', isScholarRecord(link) ? '' : link],
  ].filter(([, value]) => value);
  return `@${entry}{${pub.id},\n${fields.map(([key, value]) => `  ${key} = {${value}}`).join(',\n')}\n}`;
}

/** schema.org entry. A cut author list stays cut: "…" is not a person. */
export const publicationJsonLd = (pub: Publication) => ({
  '@type': 'ScholarlyArticle',
  headline: pub.title,
  author: pub.authors.filter((name) => !isCut(name)).map((name) => ({ '@type': 'Person', name: clean(name) })),
  datePublished: String(pub.year),
  ...(pub.venue && { isPartOf: { '@type': 'CreativeWork', name: pub.venue } }),
  ...(primaryLink(pub) && { url: primaryLink(pub) }),
  ...(pub.doi && { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: pub.doi } }),
});
