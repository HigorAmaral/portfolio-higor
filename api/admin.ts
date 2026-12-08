import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleAdminDelete, handleAdminGet, handleAdminPatch } from './_lib/handlers.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const auth = typeof req.headers.authorization === 'string' ? req.headers.authorization : undefined;
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const result = await handleAdminGet(auth);
    return res.status(result.status).json(result.body);
  }

  if (req.method === 'PATCH') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
    const result = await handleAdminPatch(auth, body as Record<string, unknown>);
    return res.status(result.status).json(result.body);
  }

  if (req.method === 'DELETE') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
    const result = await handleAdminDelete(auth, body as Record<string, unknown>);
    return res.status(result.status).json(result.body);
  }

  return res.status(405).json({ erro: 'Método não permitido.' });
}
