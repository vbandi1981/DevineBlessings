
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// ==========================================
// DEVINE BLESSINGS - PRODUCTION CONFIGURATION
// ==========================================

// GitHub Pages project deployment URL
const base = '/DevineBlessings/';

// Resolve project directory safely in ESM
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    // Essential for GitHub Pages project hosting
    base,

    // ========================================
    // PLUGINS
    // ========================================

    plugins: [
      react(),

      tailwindcss(),

      VitePWA({
        registerType: 'autoUpdate',

        includeAssets: [
          'icon.svg',
          'icon-maskable.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],

        // Progressive Web App configuration
        manifest: {
          id: base,
          name: 'Devine Blessings',
          short_name: 'Blessings',

          description:
            'Connecting Faith, Churches & Loved Ones — Christian gift marketplace and church-verified blessing request platform.',

          theme_color: '#651B2E',
          background_color: '#17263C',

          display: 'standalone',
          orientation: 'portrait-primary',

          start_url: base,
          scope: base,

          categories: ['shopping', 'lifestyle'],

          icons: [
            {
              src: `${base}pwa-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}pwa-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}pwa-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },

        // Service worker and caching
        workbox: {
          globPatterns: [
            '**/*.{js,css,html,ico,png,svg,woff,woff2}',
          ],

          runtimeCaching: [
            {
              urlPattern:
                /^https:\/\/fonts\.googleapis\.com\/.*/i,

              handler: 'CacheFirst',

              options: {
                cacheName: 'google-fonts-cache',

                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },

                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },

            {
              urlPattern:
                /^https:\/\/fonts\.gstatic\.com\/.*/i,

              handler: 'CacheFirst',

              options: {
                cacheName: 'gstatic-fonts-cache',

                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },

                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },

            {
              urlPattern:
                /^https:\/\/lh3\.googleusercontent\.com\/.*/i,

              handler: 'StaleWhileRevalidate',

              options: {
                cacheName: 'stitch-images-cache',

                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },

                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },

        // Development-only PWA support
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),

      // ========================================
      // CUSTOM ASSET COPYING
      // ========================================
      // Preserve the original Google AI Studio
      // generated asset-copying functionality.
      //
      // Copies src/assets into dist/src/assets.
      // This does NOT automatically rewrite
      // hardcoded root-relative URLs in React.
      {
        name: 'copy-unbundled-src-assets',

        apply: 'build',

        closeBundle() {
          const distDir = path.resolve(projectRoot, 'dist');

          const srcAssets = path.resolve(
            projectRoot,
            'src/assets'
          );

          const distAssets = path.resolve(
            distDir,
            'src/assets'
          );

          if (
            fs.existsSync(distDir) &&
            fs.existsSync(srcAssets)
          ) {
            fs.cpSync(srcAssets, distAssets, {
              recursive: true,
              force: true,
            });
          }
        },
      },
    ],

    // ========================================
    // DEPENDENCY OPTIMIZATION
    // ========================================

    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'lucide-react',
      ],
    },

    // ========================================
    // MODULE RESOLUTION
    // ========================================

    resolve: {
      dedupe: ['react', 'react-dom'],

      alias: {
        '@': projectRoot,
      },
    },

    // ========================================
    // DEVELOPMENT SERVER
    // ========================================

    server: {
      // Preserve Google AI Studio HMR behavior
      hmr: process.env.DISABLE_HMR !== 'true',

      watch:
        process.env.DISABLE_HMR === 'true'
          ? null
          : {},
    },

    // ========================================
    // PRODUCTION BUILD
    // ========================================

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      emptyOutDir: true,
    },
  };
});
