// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';


import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: netlify(),
  site: "https://wp.colombialatinmusic.com",
  base: "/",
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()]
});