import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes every asset path relative, so the build works on
// https://<user>.github.io/<any-repo-name>/ without changing config.
export default defineConfig({
  plugins: [react()],
  base: './',
});
