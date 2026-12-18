// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Final domain to be purchased; update here if a different domain is chosen.
  site: 'https://www.naassociates.com.my',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('.com.my/') && !page.includes('/privacy/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-MY', ms: 'ms-MY' } },
    }),
  ],
});
