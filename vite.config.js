import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path';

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