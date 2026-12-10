import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { isPublished, publications } from './src/research/catalog.mjs';

const previewPaths = new Set(Object.values(publications).filter(({ metadata }) => !isPublished(metadata)).map(({ metadata }) => `/insights/${metadata.slug}/`));

export default defineConfig({
  site: 'https://tevy-b.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => !previewPaths.has(new URL(url).pathname) && !/\/(?:404|index|generic|elements)\.html\/?$/.test(url),
  })],
});
