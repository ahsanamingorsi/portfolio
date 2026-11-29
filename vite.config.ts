import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site is served from the root of the custom domain (ahsanamingorsi.com),
// so base stays '/'. Only change it if the site ever moves to
// https://<user>.github.io/<repo>/ without a custom domain.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  define: { __BUILD_YEAR__: String(new Date().getFullYear()) },
  // The server bundle used for pre-rendering does not need a copy of public/.
  publicDir: isSsrBuild ? false : 'public',
  build: { target: 'es2022', sourcemap: false },
}));
