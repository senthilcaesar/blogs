import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { searchIndexPlugin } from './vite/searchIndexPlugin.js';

export default defineConfig({
  base: '/blogs/',
  plugins: [react(), searchIndexPlugin()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
  },
});
