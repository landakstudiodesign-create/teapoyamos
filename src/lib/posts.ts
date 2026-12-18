import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export const getPosts = async (lang: Lang) =>
  (await getCollection('blog', (post) => post.id.startsWith(`${lang}/`)))
    .map((post) => ({ ...post, slug: post.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
