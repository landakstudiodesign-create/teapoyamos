import type { Lang } from './i18n';

const dateFormats = {
  es: new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
};

export const formatDate = (date: Date, lang: Lang = 'es') => dateFormats[lang].format(date);
