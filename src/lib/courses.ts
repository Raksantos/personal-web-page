import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/types';
import { withBase } from '../i18n/ui';

export type Course = CollectionEntry<'courses'>;
export type Lesson = CollectionEntry<'lessons'>;
export type Material = Lesson['data']['materials'][number];

/** Drafts show up in `astro dev` only. Every listing and route goes through here. */
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** Current courses first, then newest school year. */
export async function getCourses(): Promise<Course[]> {
  return (await getCollection('courses', visible)).sort(
    (a, b) =>
      Number(b.data.status === 'current') - Number(a.data.status === 'current') ||
      b.data.year - a.data.year ||
      a.data.title.pt.localeCompare(b.data.title.pt),
  );
}

export async function getLessons(course: Course): Promise<Lesson[]> {
  return (await getCollection('lessons', visible))
    .filter((lesson) => lesson.id.startsWith(`${course.id}/`))
    .sort((a, b) => a.data.order - b.data.order);
}

/** URL segment of a lesson: its file name. */
export const lessonSlug = (lesson: Lesson): string => lesson.id.split('/')[1];

/** YAML dates are UTC midnight; formatting in local time would show the day before. */
export function formatDate(date: Date, lang: Lang = 'pt'): string {
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-GB', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(date);
}

export const isExternal = (url: string): boolean => /^https?:\/\//.test(url);
export const materialHref = (url: string): string => (isExternal(url) ? url : withBase(url));
