import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Objects are strict so that a misspelled field fails the build instead of
// silently disappearing from the page.

const i18nText = z.strictObject({ en: z.string().min(1), pt: z.string().min(1) });

/** A full URL, or a file path relative to `public/` (checked at build time). */
const fileOrUrl = z.string().refine(
  (value) => /^https?:\/\//.test(value) || existsSync(join(process.cwd(), 'public', value)),
  { error: 'must be an http(s) URL or an existing file inside public/' },
);

const material = z.strictObject({
  title: z.string().min(1),
  kind: z.enum(['slides', 'exercise', 'video', 'reading', 'file', 'link']),
  url: fileOrUrl,
});

const base = 'src/content/courses';

/** src/content/courses/<course>/index.md — the body is the syllabus (ementa). */
const courses = defineCollection({
  loader: glob({ base, pattern: '*/index.md', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.strictObject({
    title: i18nText,
    summary: i18nText,
    year: z.number().int(),
    status: z.enum(['current', 'past']),
    draft: z.boolean().default(false),
    class: z.string().optional(),
    workload: z.string().optional(),
    schedule: z
      .array(z.strictObject({ day: z.string(), time: z.string(), room: z.string().optional() }))
      .default([]),
    calendar: z.array(z.strictObject({ date: z.date(), topic: z.string() })).default([]),
    assessment: z
      .array(z.strictObject({ name: z.string(), weight: z.string().optional(), date: z.date().optional() }))
      .default([]),
    bibliography: z.array(z.string()).default([]),
    notices: z.array(z.strictObject({ date: z.date(), text: z.string() })).default([]),
    materials: z.array(material).default([]),
  }),
});

/** src/content/courses/<course>/lessons/<lesson>.md — Portuguese only. */
const lessons = defineCollection({
  loader: glob({
    base,
    pattern: '*/lessons/*.md',
    generateId: ({ entry }) => entry.replace('/lessons/', '/').replace(/\.md$/, ''),
  }),
  schema: z.strictObject({
    title: z.string().min(1),
    order: z.number().int(),
    summary: z.string().min(1),
    date: z.date().optional(),
    draft: z.boolean().default(false),
    materials: z.array(material).default([]),
  }),
});

export const collections = { courses, lessons };
