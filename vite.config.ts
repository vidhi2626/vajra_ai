/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function contactApiPlugin(): Plugin {
  const mountContactMiddleware = (server: {
    middlewares: {
      use: (
        fn: (
          req: import('http').IncomingMessage & { originalUrl?: string },
          res: import('http').ServerResponse,
          next: () => void
        ) => void
      ) => void;
    };
  }) => {
    server.middlewares.use(async (req, res, next) => {
      const rawUrl = req.originalUrl || req.url || '';
      const url = rawUrl.split('?')[0];
      if (url === '/api/contact' || url === '/api/contact/') {
        try {
          const { handleContactRequest } = await import('./server/contactHandler.js');
          await handleContactRequest(req, res);
        } catch (err) {
          console.error('[Vite Contact Middleware Error]:', err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                success: false,
                error: "We couldn't send your message right now. Please try again shortly.",
              })
            );
          }
        }
        return;
      }
      next();
    });
  };

  return {
    name: 'contact-api-plugin',
    configureServer(server) {
      mountContactMiddleware(server);
    },
    configurePreviewServer(server) {
      mountContactMiddleware(server);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), contactApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5174,
    cors: true,
    proxy: {
      '/api/billing': {
        target: process.env.VITE_BILLING_PROXY_TARGET || 'https://vajra-tech.in',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 5174,
    cors: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
          }
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    setupFiles: './src/test/setup.ts',
    testTimeout: 25000,
    hookTimeout: 25000,
    fileParallelism: false,
  },
});
