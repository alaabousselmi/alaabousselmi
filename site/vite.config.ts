import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://alaabousselmi.github.io/alaabousselmi/
export default defineConfig({
  base: process.env.SITE_BASE ?? '/alaabousselmi/',
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: true },
});
