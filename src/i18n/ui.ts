import type { Lang } from '../data/types';

export const languages: Record<Lang, string> = {
  en: 'English',
  pt: 'Português',
};

export const defaultLang: Lang = 'en';

/** Logical page keys -> URL segment per language. '' is the home page. */
export const routes = {
  home: { en: '', pt: '' },
  publications: { en: 'publications', pt: 'publicacoes' },
  cv: { en: 'cv', pt: 'cv' },
  resume: { en: 'resume', pt: 'curriculo-profissional' },
} as const;

export type RouteKey = keyof typeof routes;

export const ui = {
  en: {
    'a11y.skip': 'Skip to content',
    'nav.home': 'Home',
    'nav.publications': 'Publications',
    'nav.cv': 'Academic CV',
    'nav.resume': 'Professional CV',
    'hero.interests': 'Research interests',
    'hero.contact': 'Get in touch',
    'metrics.title': 'Google Scholar',
    'metrics.citations': 'Citations',
    'metrics.hindex': 'h-index',
    'metrics.i10': 'i10-index',
    'metrics.updated': 'Updated',
    'metrics.empty': 'Metrics have not been imported yet.',
    'section.featuredPublications': 'Selected publications',
    'section.experience': 'Experience',
    'section.education': 'Education',
    'section.supervisions': 'Supervisions',
    'section.boards': 'Examination boards',
    'adv.ongoing': 'ongoing',
    'adv.empty': 'Nothing imported from Lattes yet.',
    'section.profiles': 'Find me on',
    'action.seeAll': 'See all',
    'pub.title': 'Publications',
    'pub.intro': 'Journal articles, conference papers and preprints.',
    'pub.filter.all': 'All',
    'pub.filter.journal': 'Journals',
    'pub.filter.conference': 'Conferences',
    'pub.filter.preprint': 'Preprints',
    'pub.filter.chapter': 'Book chapters',
    'pub.filter.thesis': 'Theses',
    'pub.filter.other': 'Other',
    'pub.empty': 'No publications imported yet.',
    'pub.citedBy': 'Cited by',
    'cv.title': 'Academic CV',
    'resume.title': 'Professional CV',
    'section.patents': 'Patents and software registrations',
    'cv.download': 'Download PDF',
    'cv.lattes': 'Full CV on Lattes',
    'cv.advisor': 'Advisor',
    'cv.coadvisor': 'Co-advisor',
    'footer.builtWith': 'Built with Astro. Source on GitHub.',
    'lang.switch': 'Português',
  },
  pt: {
    'a11y.skip': 'Pular para o conteúdo',
    'nav.home': 'Início',
    'nav.publications': 'Publicações',
    'nav.cv': 'Currículo Acadêmico',
    'nav.resume': 'Currículo Profissional',
    'hero.interests': 'Interesses de pesquisa',
    'hero.contact': 'Fale comigo',
    'metrics.title': 'Google Scholar',
    'metrics.citations': 'Citações',
    'metrics.hindex': 'índice h',
    'metrics.i10': 'índice i10',
    'metrics.updated': 'Atualizado em',
    'metrics.empty': 'As métricas ainda não foram importadas.',
    'section.featuredPublications': 'Publicações selecionadas',
    'section.experience': 'Experiência',
    'section.education': 'Formação',
    'section.supervisions': 'Orientações',
    'section.boards': 'Bancas',
    'adv.ongoing': 'em andamento',
    'adv.empty': 'Nada importado do Lattes ainda.',
    'section.profiles': 'Me encontre em',
    'action.seeAll': 'Ver todas',
    'pub.title': 'Publicações',
    'pub.intro': 'Artigos em periódicos, trabalhos em eventos e preprints.',
    'pub.filter.all': 'Todas',
    'pub.filter.journal': 'Periódicos',
    'pub.filter.conference': 'Eventos',
    'pub.filter.preprint': 'Preprints',
    'pub.filter.chapter': 'Capítulos de livro',
    'pub.filter.thesis': 'Teses',
    'pub.filter.other': 'Outras',
    'pub.empty': 'Nenhuma publicação importada ainda.',
    'pub.citedBy': 'Citado por',
    'cv.title': 'Currículo Acadêmico',
    'resume.title': 'Currículo Profissional',
    'section.patents': 'Patentes e registros de software',
    'cv.download': 'Baixar PDF',
    'cv.lattes': 'Currículo completo no Lattes',
    'cv.advisor': 'Orientador',
    'cv.coadvisor': 'Coorientador',
    'footer.builtWith': 'Feito com Astro. Código no GitHub.',
    'lang.switch': 'English',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function getLangFromUrl(url: URL): Lang {
  // Strip the deploy base before looking at the first segment.
  const path = stripBase(url.pathname);
  const [, first] = path.split('/');
  return first === 'pt' ? 'pt' : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** '/personal-web-page/' -> '' ; keeps a leading slash off the result. */
function baseSegment(): string {
  const raw = import.meta.env.BASE_URL ?? '/';
  return raw.replace(/^\/+|\/+$/g, '');
}

export function stripBase(pathname: string): string {
  const base = baseSegment();
  if (!base) return pathname;
  const prefix = `/${base}`;
  if (pathname === prefix) return '/';
  if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname;
}

/** Prefix any absolute site path with the deploy base. Use for every href/src. */
export function withBase(path: string): string {
  const base = baseSegment();
  const clean = path.replace(/^\/+/, '');
  const joined = base ? `/${base}/${clean}` : `/${clean}`;
  return joined.replace(/\/+$/, '') || '/';
}

/** URL for a logical page in a given language, base included. */
export function pathFor(key: RouteKey, lang: Lang): string {
  const segment = routes[key][lang];
  const parts = [lang === defaultLang ? '' : lang, segment].filter(Boolean);
  return withBase(parts.join('/'));
}

/** Which logical page is the current URL? Falls back to home. */
export function routeKeyFromUrl(url: URL): RouteKey {
  const path = stripBase(url.pathname).replace(/^\/+|\/+$/g, '');
  const segments = path.split('/').filter(Boolean);
  const segment = segments[0] === 'pt' ? (segments[1] ?? '') : (segments[0] ?? '');
  const found = (Object.keys(routes) as RouteKey[]).find(
    (key) => routes[key].en === segment || routes[key].pt === segment,
  );
  return found ?? 'home';
}

export const navOrder: RouteKey[] = ['home', 'publications', 'cv', 'resume'];

export const navLabelKey: Record<RouteKey, UIKey> = {
  home: 'nav.home',
  publications: 'nav.publications',
  cv: 'nav.cv',
  resume: 'nav.resume',
};
