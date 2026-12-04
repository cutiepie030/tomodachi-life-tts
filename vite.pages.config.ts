import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';
import { defineConfig } from 'vite';

// The original Vinext development server remains available through npm run dev.
// Pages serves the same React application and audio worker without a server.
export default defineConfig({
  root: fileURLToPath(new URL('./pages/', import.meta.url)),
  base: process.env.PAGES_BASE_PATH || '/tomodachi-life-tts/',
  publicDir: fileURLToPath(new URL('./public/', import.meta.url)),
  resolve: {
    alias: { '@': fileURLToPath(new URL('./', import.meta.url)) },
  },
  css: { postcss: { plugins: [tailwindcss()] } },
  plugins: [react()],
  build: {
    outDir: fileURLToPath(new URL('./dist-pages/', import.meta.url)),
    emptyOutDir: true,
  },
});
