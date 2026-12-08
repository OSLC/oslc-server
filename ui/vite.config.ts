import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // oslc-browser and oslc-client are file: links, so each would otherwise bundle the rdflib
  // under its own real path. One copy keeps the bundle smaller and the rdflib terms shared.
  resolve: {
    dedupe: ['rdflib'],
  },
  build: {
    outDir: '../public',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/oslc': 'http://localhost:3001',
      '/resource': 'http://localhost:3001',
      '/compact': 'http://localhost:3001',
      '/sparql': 'http://localhost:3001',
      '/dialog': 'http://localhost:3001',
    },
  },
});
