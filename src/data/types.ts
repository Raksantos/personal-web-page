export type Lang = 'en' | 'pt';

/** Prose that exists in both languages. */
export type I18nText = Record<Lang, string>;
export type I18nList = Record<Lang, string[]>;

export interface Profile {
  name: string;
  /** Exact spellings of the owner's name in author lists, used to highlight it. */
  authorNames: string[];
  headline: I18nText;
  eyebrow: I18nText;
  tagline: I18nText;
  affiliation: I18nText;
  affiliations: { name: string; role: I18nText }[];
  location: I18nText;
  email: string;
  avatar: string;
  cv: string;
  bio: I18nList;
  interests: I18nList;
  links: Record<string, string>;
}

export type PublicationType = 'journal' | 'conference' | 'preprint' | 'chapter' | 'thesis' | 'other';

export type PublicationTopic = 'reinforcement' | 'multiagent' | 'education' | 'health' | 'systems';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  type: PublicationType;
  doi: string;
  url: string;
  /** Direct links, shown only when filled in. */
  pdf?: string;
  code?: string;
  /** Shown on the home page. */
  featured?: boolean;
  topics?: PublicationTopic[];
  citations?: number | null;
  abstract?: I18nText;
  /** manual | lattes | scholar — which pipeline last wrote this entry. */
  source: string;
}

export interface Metrics {
  source: string;
  updatedAt: string | null;
  citations: number | null;
  citations5y: number | null;
  hIndex: number | null;
  i10Index: number | null;
}

/** A patent or registered computer program. */
export interface Patent {
  id: string;
  title: string;
  authors: string[];
  kind: I18nText;
  /** Registration number, e.g. BR512020001272-8. */
  registration: string;
  registrar: string;
  /** ISO date of registration. */
  date: string;
  year: number;
  source: string;
}

/** A professional or research position. `end: null` means it is current. */
export interface Experience {
  id: string;
  role: I18nText;
  organization: string;
  start: number | null;
  end: number | null;
  description?: I18nText;
  source: string;
}

/** A thesis supervision, or a seat on an examination board. */
export interface Advising {
  id: string;
  kind: 'supervision' | 'board';
  /** Degree level, already labelled in both languages by the Lattes script. */
  level: I18nText;
  title: string;
  student: string;
  institution: string;
  year: number | null;
  status: 'completed' | 'ongoing';
  source: string;
}

export interface Education {
  degree: I18nText;
  institution: string;
  start: number | null;
  end: number | null;
  /** Thesis/dissertation title, when the degree has one. */
  title?: string;
  advisor?: string;
  coadvisor?: string;
  source: string;
}

export interface ResearchLine {
  id: 'marl' | 'its' | 'irl';
  /** A side line, as opposed to the core of the current research. */
  complementary: boolean;
  title: I18nText;
  acronym: string;
  summary: I18nText;
  topics: I18nList;
}

export interface Research {
  question: I18nText;
  intro: I18nText;
  lines: ResearchLine[];
  /** Publications with these topics are listed as related work. */
  relatedTopics: PublicationTopic[];
  /** Other areas with publications, kept apart from the current lines. */
  background: { topic: PublicationTopic; title: I18nText; summary: I18nText }[];
}

export interface Project {
  id: string;
  /** Registered software, or a project built inside an institution. */
  group: 'registered' | 'institutional';
  featured?: boolean;
  title: I18nText;
  summary: I18nText;
  organization?: string;
  /** What the site owner did in it. */
  role?: I18nText;
  technologies?: string[];
  /** Ids in patents.json and publications.json. An unknown id fails the build. */
  patents: string[];
  publications: string[];
  links: { label: I18nText; url: string }[];
}
