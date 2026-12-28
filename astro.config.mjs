import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://status.sametbasbug.com',
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap()],
});
