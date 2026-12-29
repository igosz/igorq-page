import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://igorq.pl',
  build: {
    assets: '_astro',
  },
});
