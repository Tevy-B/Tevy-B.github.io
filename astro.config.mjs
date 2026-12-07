import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tevy-b.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => !/\/(?:404|index|generic|elements)\.html\/?$/.test(url),
  })],
});
