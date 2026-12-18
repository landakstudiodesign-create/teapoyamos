export type Lang = 'es' | 'en';

export const getStaticPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];

export const getLang = (url: URL): Lang => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'es');

export const stripLang = (path: string) => path.replace(/^\/en(?=\/|$)/, '') || '/';

export const localize = (href: string, lang: Lang) => {
  if (lang === 'es' || !href.startsWith('/') || /^\/en(\/|$)/.test(href)) return href;
  return href === '/' ? '/en' : `/en${href}`;
};

export const switchLang = (path: string, lang: Lang) => localize(stripLang(path), lang);

export const ui = {
  es: {
    home: 'Inicio',
    skip: 'Saltar al contenido',
    menu: 'Menú',
    mainNav: 'Principal',
    mainNavMobile: 'Principal (móvil)',
    breadcrumb: 'Ruta de navegación',
    onThisPage: 'En esta página',
    startHere: 'Empezar aquí',
    support: 'Apóyanos',
    follow: 'Síguenos',
    socialNav: 'Redes sociales',
    sitemap: 'Mapa del sitio',
    compareOptions: 'Comparar opciones',
    designOption: 'Opción de diseño',
    lowStimulation: 'Baja estimulación',
    calm: 'Calma',
    foundation: 'Fundación',
    footerAbout:
      'TEApoyamos es una fundación dedicada a la investigación, la formación y el acompañamiento a las personas con discapacidad y sus familias. Asesoramos procesos de inclusión social en organizaciones públicas y privadas y formulamos proyectos de innovación social y generación de conocimiento.',
    nonProfit: 'Entidad sin ánimo de lucro',
    madeBy: 'Sitio creado por',
    langName: 'Español',
    switchTo: 'English',
    switchLabel: 'Read in English',
    ogImageAlt: 'Familias de la red TEApoyamos con la pancarta de la fundación.',
  },
  en: {
    home: 'Home',
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main',
    mainNavMobile: 'Main (mobile)',
    breadcrumb: 'Breadcrumb',
    onThisPage: 'On this page',
    startHere: 'Start here',
    support: 'Support us',
    follow: 'Follow us',
    socialNav: 'Social media',
    sitemap: 'Site map',
    compareOptions: 'Compare options',
    designOption: 'Design option',
    lowStimulation: 'Low stimulation',
    calm: 'Calm',
    foundation: 'Foundation',
    footerAbout:
      'TEApoyamos is a foundation dedicated to research, training and support for people with disabilities and their families. We advise public and private organizations on social inclusion and design social innovation and knowledge-building projects.',
    nonProfit: 'Non-profit organization',
    madeBy: 'Website by',
    langName: 'English',
    switchTo: 'Español',
    switchLabel: 'Leer en español',
    ogImageAlt: 'Families from the TEApoyamos network holding the foundation’s banner.',
  },
} as const satisfies Record<Lang, Record<string, string>>;
