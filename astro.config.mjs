// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';


import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  //output: 'server',
  adapter: node({
    mode: 'standalone', // Configuración recomendada para SSR
  }),
  site: "https://wp.colombialatinmusic.com",
  base: "/",
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()]
});