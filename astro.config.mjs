import { defineConfig } from 'astro/config';

export default defineConfig({
  build: {
    assets: 'static',
  },
  base: import.meta.env.DEV ? undefined : '/project-239/',
  site: import.meta.env.DEV
    ? 'http://127.0.0.1:4321/'
    : 'https://dominicnikolai.github.io/project-239/',
});
