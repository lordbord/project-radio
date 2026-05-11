// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

import auth from 'auth-astro';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), auth()],

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: cloudflare()
});