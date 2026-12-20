import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath } from 'node:url';

const content = fileURLToPath(new URL('../app/src/content', import.meta.url));

// The app's media.ts (shared with the phone app) loads its pictures with require('../../assets/pictures/x.jpg').
// Vite does not know require(), so here every such require() becomes an import (the picture's web address).
function requireToImport(): Plugin {
  return {
    name: 'require-to-import',
    enforce: 'pre',
    transform(code, id) {
      if (!/content[\\/]media\.ts$/.test(id)) return;
      const imports: string[] = [];
      const out = code.replace(/require\((['"])([^'"]+\.(?:jpg|jpeg|png|webp))\1\)/g, (_m, _q, path) => {
        const name = `__picture${imports.length}`;
        imports.push(`import ${name} from ${JSON.stringify(path)};`);
        return name;
      });
      return imports.length ? { code: imports.join('\n') + '\n' + out, map: null } : undefined;
    },
  };
}

export default defineConfig({
  // './' works at any address (https://avraham72.github.io/Creation-Glitch/ or any other).
  base: './',
  resolve: { alias: { '@content': content } },
  server: { port: 8093, fs: { allow: ['..'] } },
  preview: { port: 8094 },
  plugins: [
    requireToImport(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'Creation Glitch',
        short_name: 'Glitch',
        description: 'Glitches in reality: stories that suggest the physical world is not all there is.',
        lang: 'en',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#000000',
        theme_color: '#000000',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,jpg,svg,woff2}'],
        runtimeCaching: [
          {
            // Commons pictures and YouTube thumbnails: kept once seen, so they show without internet too.
            urlPattern: ({ url }) => url.hostname === 'upload.wikimedia.org' || url.hostname === 'i.ytimg.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'outside-pictures',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
