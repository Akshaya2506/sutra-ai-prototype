import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works from any sub-path, including GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
});
