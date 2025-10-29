// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'http://localhost:4321',
  integrations: [react()],
  
  server: {
    host: true
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      host: '0.0.0.0',
      strictPort: false,
      hmr: {
        protocol: 'ws',
        host: 'localhost',
        port: 4321
      }
    }
  }
});