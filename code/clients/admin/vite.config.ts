import { serviceWorker } from '@feature/service-worker/vite';
import { sellgarKitPostcss } from '@sellgar/kit/postcss';

import { defineConfig, type Plugin } from 'vite';
import { readFile } from 'node:fs/promises';
import reactSwc from '@vitejs/plugin-react-swc';

function createCodeSplittingGroups(mapping: Record<string, string[]>) {
  const entries = Object.entries(mapping);

  return entries.map(([name, packages], index) => ({
    name,
    test: (id: string) => packages.some((pkg) => id.includes(pkg)),
    priority: entries.length - index,
  }));
}

function developmentRuntimeEnvironment(): Plugin {
  return {
    name: 'admin-development-runtime-environment',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (
          request.url?.split('?')[0] !== '/config.js' ||
          (!process.env.ADMIN_SOCKET_GATEWAY_TARGET && !process.env.ADMIN_CDN_IMAGES_URL)
        ) {
          next();
          return;
        }
        try {
          const defaults = await readFile(new URL('./public/config.js', import.meta.url), 'utf8');
          const overrides = process.env.ADMIN_CDN_IMAGES_URL
            ? { CDN_IMAGES_URL: process.env.ADMIN_CDN_IMAGES_URL }
            : {};
          const socket = process.env.ADMIN_SOCKET_GATEWAY_TARGET
            ? 'window.env.SOCKET_GATEWAY_API = window.location.origin;'
            : '';
          response.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          response.setHeader('Cache-Control', 'no-store');
          response.end(`${defaults}\nObject.assign(window.env, ${JSON.stringify(overrides)});\n${socket}\n`);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  cacheDir: process.env.ADMIN_VITE_CACHE_DIR || '/tmp/.vite',
  server: {
    proxy: {
      ...(process.env.ADMIN_SOCKET_GATEWAY_TARGET
        ? { '/socket.io': { target: process.env.ADMIN_SOCKET_GATEWAY_TARGET, changeOrigin: true, ws: true } }
        : {}),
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
    developmentRuntimeEnvironment(),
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
