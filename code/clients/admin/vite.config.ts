import { serviceWorker } from '@feature/service-worker/vite';
import { sellgarKitPostcss } from '@sellgar/kit/postcss';

import { defineConfig } from 'vite';
import reactSwc from '@vitejs/plugin-react-swc';

function createCodeSplittingGroups(mapping: Record<string, string[]>) {
  const entries = Object.entries(mapping);

  return entries.map(([name, packages], index) => ({
    name,
    test: (id: string) => packages.some((pkg) => id.includes(pkg)),
    priority: entries.length - index,
  }));
}

export default defineConfig({
  cacheDir: process.env.ADMIN_VITE_CACHE_DIR || '/tmp/.vite',
  server: {
    proxy: {
      '/api/admin': {
        target: process.env.ADMIN_GATEWAY_URL || 'http://127.0.0.1:4020',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/admin/, ''),
      },
    },
  },
  build: {
    cssTarget: ['safari15.4', 'ios15.4', 'chrome109', 'firefox115'],
    cssMinify: 'lightningcss',
    modulePreload: false,
    outDir: 'build',
    chunkSizeWarningLimit: 4000,
    sourcemap: process.env.SOURCE_MAP === 'true',
    rolldownOptions: {
      output: {
        keepNames: false,
        codeSplitting: {
          groups: createCodeSplittingGroups({
            'react.vendor': ['react', 'react-dom', 'react-router'],
          }),
        },
      },
    },
  },
  optimizeDeps: {
    include: ['nanoid/non-secure'],
  },
  css: {
    postcss: {
      plugins: sellgarKitPostcss(),
    },
  },
  plugins: [
    reactSwc({
      plugins: [],
      tsDecorators: true,
    }),
    serviceWorker({
      manifest: {
        id: '/',
        lang: 'ru',
        name: 'Sellgar Admin',
        short_name: 'Sellgar',
        theme_color: '#ffffff',
        display: 'fullscreen',
        background_color: '#ffffff',
        start_url: '.',
      },
    }),
  ],
});
