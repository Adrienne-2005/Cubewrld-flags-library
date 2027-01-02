import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';

export default defineConfig({
  base: '/Cubewrld-flags-library/',
  build: {
    rolldownOptions: {
      input: {
        main: resolve('index.html'),
        error: resolve('404.html'),
      },
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/,
            },
            {
              name: 'radix-vendor',
              test: /node_modules[\\/](radix-ui|@radix-ui)[\\/]/,
            },
          ],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.js',
    include: ['src/tests/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/tests/**'],
    },
  },
  server: {
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app'],
    hmr: {
      clientPort: 443,
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'production-csp',
      apply: 'build',
      transformIndexHtml() {
        return [
          {
            tag: 'meta',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: [
                "default-src 'none'",
                "script-src 'self'",
                "style-src 'self' https://cdnjs.cloudflare.com",
                "font-src 'self' https://cdnjs.cloudflare.com",
                "img-src 'self'",
                "connect-src 'self'",
                "object-src 'none'",
                "frame-src 'none'",
                "base-uri 'none'",
                "form-action 'none'"
              ].join('; ')
            },
            injectTo: 'head-prepend'
          }
        ];
      }
    },
    {
      name: 'custom-404',
      configureServer(server) {
        server.middlewares.use(async function (req, res, next) {
          const base = server.config.base;
          const pathname = new URL(req.url, 'http://localhost').pathname;

          if (
            req.method !== 'GET' ||
            !req.headers.accept?.includes('text/html') ||
            [
              '/',
              base,
              `${base}index.html`,
              `${base}404.html`
            ].includes(pathname)
          ) {
            return next();
          }

          try {
            const html = await readFile(resolve('404.html'), 'utf-8');
            const page = await server.transformIndexHtml('/404.html', html);

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(page);
          } catch (error) {
            next(error);
          }
        });
      }
    },
    {
      name: 'react-devtools',
      apply: 'serve',
      transformIndexHtml() {
        return [
          {
            tag: 'script',
            attrs: {
              src: 'http://localhost:8097'
            },
            injectTo: 'head-prepend'
          }
        ];
      }
    }
  ],
})