import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Keep the file name exactly as written, because it is the page address.
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

// `categories: Awards` and `categories: [Awards]` are both accepted.
const list = z
  .union([z.array(z.coerce.string()), z.coerce.string()])
  .nullish()
  .transform((v) => (v == null ? [] : Array.isArray(v) ? v : [v]));

// Read "2026-12-06", "2026/12/6" etc. as that calendar day on every computer. An empty date is an error.
const newsDate = z.preprocess((v) => {
  const m = typeof v === 'string' && /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(v);
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : (v ?? undefined);
}, z.coerce.date());

// Image paths may be written with or without the leading slash.
const imagePath = z
  .string()
  .nullish()
  .transform((v) => (!v ? undefined : /^(https?:)?\//.test(v) ? v : `/${v}`));

const news = defineCollection({
  loader: glob({ base: './_news', pattern: '**/*.md', generateId }),
  schema: z.object({
    title: z.string(),
    date: newsDate,
    excerpt: z.string().nullish(),
    categories: list,
    tags: list,
    featured_image: imagePath,
    image_caption: z.string().nullish(),
    header: z.object({ teaser: imagePath }).nullish(),
  }),
});

const topics = defineCollection({
  loader: glob({ base: './_publications', pattern: '**/*.md', generateId }),
  schema: z.object({ title: z.string() }),
});

export const collections = { news, topics };
