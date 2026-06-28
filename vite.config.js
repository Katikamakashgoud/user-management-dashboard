import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves from /repo-name/ — set GITHUB_PAGES=true in CI
  base: process.env.GITHUB_PAGES ? '/user-management-dashboard/' : '/',
  plugins: [react(), tailwindcss()],
});
