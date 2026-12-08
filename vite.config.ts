import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  handleAdminDelete,
  handleAdminGet,
  handleAdminPatch,
  handleContatoPost,
  handleHealthz,
  handleOpenApi,
  handleRecadosGet,
  handleRecadosPost,
} from './api/_lib/handlers';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (!url || !url.startsWith('/api/')) {
          return next();
        }

        const ip = req.socket.remoteAddress || '127.0.0.1';

        try {
          if (url === '/api/healthz' && req.method === 'GET') {
            const result = await handleHealthz();
            return sendJson(res, result.status, result.body);
          }

          if (url === '/api/recados') {
            if (req.method === 'GET') {
              const result = await handleRecadosGet();
              return sendJson(res, result.status, result.body);
            }
            if (req.method === 'POST') {
              const body = await readJsonBody(req);
              const result = await handleRecadosPost(body, ip);
              return sendJson(res, result.status, result.body);
            }
            return sendJson(res, 405, { erro: 'Método não permitido.' });
          }

          if (url === '/api/contato' && req.method === 'POST') {
            const body = await readJsonBody(req);
            const result = await handleContatoPost(body, ip);
            return sendJson(res, result.status, result.body);
          }

          if (url === '/api/openapi' && req.method === 'GET') {
            const result = handleOpenApi();
            return sendJson(res, result.status, result.body);
          }

          if (url === '/api/admin') {
            const auth = typeof req.headers.authorization === 'string' ? req.headers.authorization : undefined;
            if (req.method === 'GET') {
              const result = await handleAdminGet(auth);
              return sendJson(res, result.status, result.body);
            }
            if (req.method === 'PATCH') {
              const body = await readJsonBody(req);
              const result = await handleAdminPatch(auth, body);
              return sendJson(res, result.status, result.body);
            }
            if (req.method === 'DELETE') {
              const body = await readJsonBody(req);
              const result = await handleAdminDelete(auth, body);
              return sendJson(res, result.status, result.body);
            }
            return sendJson(res, 405, { erro: 'Método não permitido.' });
          }

          return sendJson(res, 404, { erro: 'Endpoint não encontrado.' });
        } catch (err) {
          console.error('Erro na API local:', err);
          return sendJson(res, 500, { erro: 'Erro interno na API local.' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
