// Written by hand (not a plugin) to keep the existing /sitemap.xml address.
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { isoDate, getNews, newsUrl } from '../lib/news';

export async function GET({ site }: APIContext) {
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .filter((p) => !p.includes('[') && !p.includes('404'))
    .map((p) => ({ path: p.replace(/^\./, '').replace(/(index)?\.astro$/, '').replace(/([^/])$/, '$1/') }));
  const topics = (await getCollection('topics')).map((t) => ({ path: `/publications/${t.id}/` }));
  const news = (await getNews()).map((n) => ({ path: newsUrl(n), date: isoDate(n.data.date) }));
  const urls = [...pages, ...topics, ...news].map(
    (u) => `<url><loc>${new URL(u.path, site)}</loc>${'date' in u ? `<lastmod>${u.date}</lastmod>` : ''}</url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
