// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/config.ts';

// GitHub Pages serves a project site from a subfolder (vladarey.github.io/pawmia-landing/):
// the deploy workflow sets SITE_URL and BASE_PATH. Locally and on the real domain both stay default.
export default defineConfig({
  site: process.env.SITE_URL || SITE_URL,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'uk', locales: { uk: 'uk', en: 'en' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
