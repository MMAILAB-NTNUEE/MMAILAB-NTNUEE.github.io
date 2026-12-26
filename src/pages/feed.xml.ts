import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../lib/data';
import { getNews, newsExcerpt, newsUrl } from '../lib/news';

export async function GET(context: APIContext) {
  return rss({
    title: `${site.short_name} News`,
    description: site.description,
    site: context.site!,
    items: (await getNews()).map((n) => ({
      title: n.data.title, pubDate: n.data.date, description: newsExcerpt(n), link: newsUrl(n),
    })),
  });
}
