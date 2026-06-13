import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jeluioffre.com',
  integrations: [
    tailwind(),
    sitemap(),
  ],
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
