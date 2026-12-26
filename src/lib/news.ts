import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'news'>;

/** All news, newest first. */
export async function getNews(): Promise<NewsEntry[]> {
  const news = await getCollection('news');
  return news.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

export const newsUrl = (entry: NewsEntry) => `/news/${encodeURIComponent(entry.id)}/`;

export const newsCategory = (entry: NewsEntry) => {
  const c = entry.data.categories[0];
  return c ? c[0].toUpperCase() + c.slice(1) : undefined;
};

export const DEFAULT_TEASER = '/assets/images/website-launch.png';
export const newsImage = (entry: NewsEntry) => entry.data.header?.teaser ?? entry.data.featured_image;

/** Front matter excerpt, or the first paragraph of the article as plain text. */
export function newsExcerpt(entry: NewsEntry, max = 160): string {
  const plain = (s: string) =>
    s
      .replace(/<[^>]+>/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  const body = (entry.body ?? '').replace(/^#{1,6}\s.*$/gm, '');
  const text = plain(entry.data.excerpt ?? '') || (body.split(/\n\s*\n/).map(plain).find(Boolean) ?? '');
  if (text.length <= max) return text;
  // Cut at a space when there is one nearby (Chinese text has none).
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.7 ? cut.slice(0, space) : cut).replace(/[\s,;:]+$/, '')}…`;
}

// Taipei time: plain dates (midnight UTC) keep their day, and so do times written with +0800.
const timeZone = 'Asia/Taipei';
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone });
export const isoDate = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone });
