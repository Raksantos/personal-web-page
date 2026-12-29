import type { Lang } from '../data/types';

export const languages: Record<Lang, string> = {
  en: 'English',
  pt: 'Português',
};

export const defaultLang: Lang = 'pt';

/** Logical page keys -> URL segment per language. '' is the home page. */
export const routes = {
  home: { en: '', pt: '' },
  research: { en: 'research', pt: 'pesquisa' },
  publications: { en: 'publications', pt: 'publicacoes' },
  courses: { en: 'courses', pt: 'disciplinas' },
  projects: { en: 'projects', pt: 'projetos' },
  cv: { en: 'cv', pt: 'cv' },
  resume: { en: 'resume', pt: 'curriculo-profissional' },
} as const;

export type RouteKey = keyof typeof routes;

export const ui = {
  en: {
    'a11y.skip': 'Skip to content',
    'nav.research': 'Research',
    'nav.projects': 'Projects',
    'nav.courses': 'Teaching',
    'courses.title': 'Teaching',
    'courses.intro': 'Courses I teach, by school year. Lessons are published in Portuguese.',
    'hero.research': 'Explore my research',
    'hero.lattes': 'Lattes CV',
    'viz.caption': 'Conceptual illustration: vehicles agree on who crosses first.',
    'viz.pause': 'Pause animation',
    'viz.play': 'Play animation',
    'bento.title': 'Explore the site',
    'bento.research': 'Agents that learn, communicate and cooperate, with an emphasis on intelligent transportation.',
    'bento.publications': 'Articles on AI, education and health',
    'bento.courses': 'Lessons and materials, by course',
    'bento.projects': 'Registered software and systems for education and justice',
    'about.interests': 'Interests',
    'about.cv': 'See the full CV',
    'research.linesHome': 'Research lines',
    'research.lines': 'Current lines',
    'research.complementary': 'Complementary line',
    'research.related': 'Related publications',
    'research.background': 'Other areas',
    'research.backgroundIntro': 'Areas I also publish in, outside the core of my current research.',
    'research.seePubs': 'See publications',
    'research.more': 'More about my research',
    'section.featuredPublications': 'Selected publications',
    'section.projects': 'Projects',
    'action.allPublications': 'All publications',
    'action.allCourses': 'All courses',
    'action.allProjects': 'All projects',
    'metrics.title': 'Citation metrics',
    'metrics.link': 'Google Scholar profile',
    'topic.reinforcement': 'Reinforcement learning',
    'topic.multiagent': 'Multi-agent systems',
    'topic.education': 'Education',
    'topic.health': 'Health',
    'topic.systems': 'Dynamic systems',
    'pub.type.journal': 'Journal article',
    'pub.type.conference': 'Conference paper',
    'pub.type.preprint': 'Preprint',
    'pub.type.chapter': 'Book chapter',
    'pub.type.thesis': 'Thesis',
    'pub.type.other': 'Other',
    'pub.search': 'Search by title, author or venue',
    'pub.year': 'Year',
    'pub.type': 'Type',
    'pub.topic': 'Topic',
    'pub.any': 'All',
    'pub.clear': 'Clear filters',
    'pub.count.one': '1 publication',
    'pub.count.many': '{n} publications',
    'pub.noMatch': 'No publication matches these filters.',
    'pub.abstract': 'Abstract',
    'pub.abstractLang': 'Abstract available in Portuguese only.',
    'pub.record': 'Publication page',
    'pub.scholar': 'Google Scholar record',
    'pub.code': 'Code',
    'pub.copy': 'Copy BibTeX',
    'pub.copied': 'BibTeX copied.',
    'pub.copyFailed': 'Could not copy. The text is selected: press Ctrl+C.',
    'proj.title': 'Projects',
    'proj.intro': 'Software I helped build, in research and in public institutions.',
    'proj.registered': 'Registered software',
    'proj.institutional': 'Institutional projects',
    'proj.role': 'Role',
    'proj.registration': 'Registration',
    'proj.publication': 'Publication',
    'proj.empty': 'No projects listed yet.',
    'footer.pages': 'Pages',
    'nav.home': 'Home',
    'nav.publications': 'Publications',
    'nav.cv': 'CV',
    'metrics.citations': 'Citations',
    'metrics.hindex': 'h-index',
    'metrics.i10': 'i10-index',
    'metrics.updated': 'Updated',
    'metrics.empty': 'Metrics have not been imported yet.',
    'section.experience': 'Experience',
    'section.education': 'Education',
    'section.supervisions': 'Supervisions',
    'section.boards': 'Examination boards',
    'adv.ongoing': 'ongoing',
    'section.profiles': 'Find me on',
    'pub.title': 'Publications',
    'pub.intro': 'Journal articles, conference papers and preprints.',
    'pub.empty': 'No publications imported yet.',
    'pub.citedBy': 'Cited by',
    'cv.title': 'Academic CV',
    'cv.description': 'Education, supervisions, examination boards and software registrations.',
    'resume.title': 'Professional CV',
    'resume.description': 'Positions held in teaching, research and software engineering.',
    'section.patents': 'Patents and software registrations',
    'cv.download': 'Download PDF',
    'cv.lattes': 'Full CV on Lattes',
    'cv.advisor': 'Advisor',
    'cv.coadvisor': 'Co-advisor',
    'footer.builtWith': 'Built with Astro. Source on GitHub.',
    'nav.menu': 'Menu',
    'nav.theme': 'Dark mode',
    'nav.breadcrumb': 'Breadcrumb',
    'section.about': 'About me',
    'cv.tab': 'Academic',
    'resume.tab': 'Professional',
    'courses.current': 'Current',
    'courses.past': 'Previous',
    'courses.empty': 'No courses published yet.',
    'courses.ptOnly': 'Lessons and materials for this course are in Portuguese.',
    'courses.goToPt': 'Go to the lessons (in Portuguese)',
    'courses.draft': 'Draft',
    'course.class': 'Class',
    'course.year': 'School year',
    'course.workload': 'Workload',
    'notFound.title': 'Page not found',
    'notFound.text': 'This address does not exist or has moved.',
    'notFound.home': 'Back to the home page',
    'lang.switch': 'Português',
  },
  pt: {
    'a11y.skip': 'Pular para o conteúdo',
    'nav.research': 'Pesquisa',
    'nav.projects': 'Projetos',
    'nav.courses': 'Ensino',
    'courses.title': 'Ensino',
    'courses.intro': 'Disciplinas que leciono, por ano letivo, com aulas e materiais abertos.',
    'hero.research': 'Conheça minha pesquisa',
    'hero.lattes': 'Currículo Lattes',
    'viz.caption': 'Ilustração conceitual: veículos combinam quem cruza primeiro.',
    'viz.pause': 'Pausar animação',
    'viz.play': 'Retomar animação',
    'bento.title': 'Explore o site',
    'bento.research': 'Agentes que aprendem, comunicam-se e cooperam, com ênfase em transporte inteligente.',
    'bento.publications': 'Artigos sobre IA, educação e saúde',
    'bento.courses': 'Aulas e materiais, por disciplina',
    'bento.projects': 'Software registrado e sistemas para educação e justiça',
    'about.interests': 'Interesses',
    'about.cv': 'Ver currículo completo',
    'research.linesHome': 'Linhas de pesquisa',
    'research.lines': 'Linhas atuais',
    'research.complementary': 'Linha complementar',
    'research.related': 'Publicações relacionadas',
    'research.background': 'Outras áreas',
    'research.backgroundIntro': 'Áreas em que também publico, fora da linha central da pesquisa atual.',
    'research.seePubs': 'Ver publicações',
    'research.more': 'Mais sobre a pesquisa',
    'section.featuredPublications': 'Publicações selecionadas',
    'section.projects': 'Projetos',
    'action.allPublications': 'Todas as publicações',
    'action.allCourses': 'Todas as disciplinas',
    'action.allProjects': 'Todos os projetos',
    'metrics.title': 'Indicadores de citação',
    'metrics.link': 'Perfil no Google Scholar',
    'topic.reinforcement': 'Aprendizado por reforço',
    'topic.multiagent': 'Sistemas multiagentes',
    'topic.education': 'Educação',
    'topic.health': 'Saúde',
    'topic.systems': 'Sistemas dinâmicos',
    'pub.type.journal': 'Artigo em periódico',
    'pub.type.conference': 'Trabalho em evento',
    'pub.type.preprint': 'Preprint',
    'pub.type.chapter': 'Capítulo de livro',
    'pub.type.thesis': 'Tese',
    'pub.type.other': 'Outro',
    'pub.search': 'Buscar por título, autor ou veículo',
    'pub.year': 'Ano',
    'pub.type': 'Tipo',
    'pub.topic': 'Tema',
    'pub.any': 'Todos',
    'pub.clear': 'Limpar filtros',
    'pub.count.one': '1 publicação',
    'pub.count.many': '{n} publicações',
    'pub.noMatch': 'Nenhuma publicação corresponde a esses filtros.',
    'pub.abstract': 'Resumo',
    'pub.abstractLang': 'Resumo disponível apenas em inglês.',
    'pub.record': 'Página da publicação',
    'pub.scholar': 'Registro no Google Scholar',
    'pub.code': 'Código',
    'pub.copy': 'Copiar BibTeX',
    'pub.copied': 'BibTeX copiado.',
    'pub.copyFailed': 'Não foi possível copiar. O texto está selecionado: use Ctrl+C.',
    'proj.title': 'Projetos',
    'proj.intro': 'Software que ajudei a construir, na pesquisa e em instituições públicas.',
    'proj.registered': 'Software registrado',
    'proj.institutional': 'Projetos institucionais',
    'proj.role': 'Atuação',
    'proj.registration': 'Registro',
    'proj.publication': 'Publicação',
    'proj.empty': 'Nenhum projeto listado ainda.',
    'footer.pages': 'Páginas',
    'nav.home': 'Início',
    'nav.publications': 'Publicações',
    'nav.cv': 'Currículo',
    'metrics.citations': 'Citações',
    'metrics.hindex': 'índice h',
    'metrics.i10': 'índice i10',
    'metrics.updated': 'Atualizado em',
    'metrics.empty': 'As métricas ainda não foram importadas.',
    'section.experience': 'Experiência',
    'section.education': 'Formação',
    'section.supervisions': 'Orientações',
    'section.boards': 'Bancas',
    'adv.ongoing': 'em andamento',
    'section.profiles': 'Me encontre em',
    'pub.title': 'Publicações',
    'pub.intro': 'Artigos em periódicos, trabalhos em eventos e preprints.',
    'pub.empty': 'Nenhuma publicação importada ainda.',
    'pub.citedBy': 'Citado por',
    'cv.title': 'Currículo Acadêmico',
    'cv.description': 'Formação, orientações, bancas e registros de software.',
    'resume.title': 'Currículo Profissional',
    'resume.description': 'Atuação em ensino, pesquisa e engenharia de software.',
    'section.patents': 'Patentes e registros de software',
    'cv.download': 'Baixar PDF',
    'cv.lattes': 'Currículo completo no Lattes',
    'cv.advisor': 'Orientador',
    'cv.coadvisor': 'Coorientador',
    'footer.builtWith': 'Feito com Astro. Código no GitHub.',
    'nav.menu': 'Menu',
    'nav.theme': 'Modo escuro',
    'nav.breadcrumb': 'Trilha de navegação',
    'section.about': 'Sobre mim',
    'cv.tab': 'Acadêmico',
    'resume.tab': 'Profissional',
    'courses.current': 'Atual',
    'courses.past': 'Anterior',
    'courses.empty': 'Nenhuma disciplina publicada ainda.',
    'courses.ptOnly': 'As aulas e os materiais desta disciplina estão em português.',
    'courses.goToPt': 'Ir para as aulas',
    'courses.draft': 'Rascunho',
    'course.class': 'Turma',
    'course.year': 'Ano letivo',
    'course.workload': 'Carga horária',
    'notFound.title': 'Página não encontrada',
    'notFound.text': 'Este endereço não existe ou mudou de lugar.',
    'notFound.home': 'Voltar ao início',
    'lang.switch': 'English',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function getLangFromUrl(url: URL): Lang {
  // Strip the deploy base before looking at the first segment.
  const path = stripBase(url.pathname);
  const [, first] = path.split('/');
  return first === 'en' ? 'en' : defaultLang;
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

/** URL for a logical page in a given language, base included. `rest` adds sub-pages. */
export function pathFor(key: RouteKey, lang: Lang, ...rest: string[]): string {
  const segment = routes[key][lang];
  const parts = [lang === defaultLang ? '' : lang, segment, ...rest].filter(Boolean);
  return withBase(parts.join('/'));
}

/** Which logical page is the current URL? Falls back to home. */
export function routeKeyFromUrl(url: URL): RouteKey {
  const path = stripBase(url.pathname).replace(/^\/+|\/+$/g, '');
  const segments = path.split('/').filter(Boolean);
  const segment = segments[0] === 'en' ? (segments[1] ?? '') : (segments[0] ?? '');
  const found = (Object.keys(routes) as RouteKey[]).find(
    (key) => routes[key].en === segment || routes[key].pt === segment,
  );
  return found ?? 'home';
}

/** `resume` is absent on purpose: it is a tab inside the CV (CvTabs). */
export const navOrder: RouteKey[] = ['home', 'research', 'publications', 'courses', 'projects', 'cv'];

export const navLabelKey: Record<RouteKey, UIKey> = {
  home: 'nav.home',
  research: 'nav.research',
  projects: 'nav.projects',
  courses: 'nav.courses',
  publications: 'nav.publications',
  cv: 'nav.cv',
  resume: 'nav.cv',
};
