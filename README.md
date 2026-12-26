# MMAILAB website

Source of <https://www.ntnummailab.org>, built with [Astro](https://astro.build) and React.
Every push to `main` is built and published by GitHub Actions (`.github/workflows/deploy.yml`).

## Updating content (no programming needed)

| What | Edit |
| --- | --- |
| News | Add a file to `_news/` (see [ADDING_NEWS_GUIDE.md](ADDING_NEWS_GUIDE.md)) |
| Members and theses | `_data/members.yml` |
| Publications list | `_data/publications.yml` |
| Professor page | `_data/professor.yml` |
| Research page | `_data/research.yml` |
| Research topic articles | `_publications/*.md` |
| Partners | `_data/partners.yml` |
| Menu | `_data/navigation.yml` |
| Site name, CV path | `_data/site.yml` |
| Images and the CV file | `public/assets/` (leave `public` out when writing the path) |

The homepage and the Contact page text are in `src/pages/index.astro` and `src/pages/contact.astro`.

## Running it locally

Needs Node.js 24 or newer.

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run check    # type check
npm run build    # production build in dist/
```

## Design

- Colours, fonts and shared styles: `src/styles/global.css` (light and dark values are at the top)
- Animated effects: `src/components/fx/`, using the MIT-licensed packages
  [border-beam, thinking-orbs, img-fx and metal-fx](https://libraries.dev)
- Pictures for each research topic: `src/lib/figures.ts`
