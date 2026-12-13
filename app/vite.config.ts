import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import contactHandler from './api/contact.ts';

/**
 * Sirve `/api/contact` en `npm run dev` con el mismo handler que usa Vercel.
 * En producción la función vive en `api/contact.ts` y la ejecuta la plataforma.
 */
function contactApi(): Plugin {
  return {
    name: 'vgm-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        void contactHandler(req, res).catch((error) => {
          console.error('[contact] Error en el middleware de desarrollo', error);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, code: 'server' }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Vite no vuelca .env en process.env; el handler del API lo necesita en dev.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) process.env[key] = value;
  }

  return {
    plugins: [react(), contactApi()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5173,
    },
    build: {
      target: 'es2022',
      sourcemap: true,
    },
  };
});
