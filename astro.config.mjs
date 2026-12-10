import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { publications } from './src/research/catalog.mjs';

const previewPaths = new Set(Object.values(publications).map(({ metadata }) => `/insights/${metadata.slug}/`));

export default defineConfig({
  site: 'https://tevy-b.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => !previewPaths.has(new URL(url).pathname) && !/\/(?:404|index|generic|elements)\.html\/?$/.test(url),
  })],
});
