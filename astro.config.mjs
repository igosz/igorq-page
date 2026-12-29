import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://igorq.pages.dev',
  build: {
    assets: '_astro',
  },
});
