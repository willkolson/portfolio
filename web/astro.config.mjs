// @ts-check
import { defineConfig } from 'astro/config';

import sanity from '@sanity/astro';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, sitemap and Open Graph. Swap for your custom domain at launch.
  site: 'https://will-olson.netlify.app',
  integrations: [
    sanity({
      projectId: 'mo4faci3',
      dataset: 'production',
      apiVersion: '2026-11-01',
      // Static build: always fetch fresh content at build time
      useCdn: false,
      injectTypes: true,
    }),
    react(),
  ],
});
