import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const resolvedSite = process.env.SITE_URL || process.env.CF_PAGES_URL || undefined;

export default defineConfig({
  site: resolvedSite,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
