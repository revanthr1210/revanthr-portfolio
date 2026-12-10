import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';

// Pages are prerendered. Only /keystatic runs on the server, which is why the
// adapter is here: it powers the CMS, not the site.
export default defineConfig({
  site: 'https://revanth-ravichandran.vercel.app',
  output: 'static',
  adapter: vercel(),
  integrations: [react(), keystatic()],
});
