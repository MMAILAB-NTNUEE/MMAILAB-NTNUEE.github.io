import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://www.ntnummailab.org',
  trailingSlash: 'always',
  // Keep whitespace between inline elements, as in ordinary HTML.
  compressHTML: true,
  redirects: { '/join': '/contact/' },
  integrations: [react()],
});
