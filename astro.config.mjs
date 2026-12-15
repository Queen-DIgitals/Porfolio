// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to the real domain once it is connected (used for the sitemap and social previews).
export default defineConfig({
  site: 'https://queen-portfolio.vercel.app',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
});
