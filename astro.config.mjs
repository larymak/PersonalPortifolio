// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://larymak.netlify.app',
  trailingSlash: 'always',
  output: 'static',
});
