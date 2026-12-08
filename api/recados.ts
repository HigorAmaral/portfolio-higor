import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleRecadosGet, handleRecadosPost } from './_lib/handlers.js';

function extractIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    const result = await handleRecadosGet();
    res.setHeader('Cache-Control', 'no-store');
    return res.status(result.status).json(result.body);
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
    const result = await handleRecadosPost(body as Record<string, unknown>, extractIp(req));
    return res.status(result.status).json(result.body);
  }

  return res.status(405).json({ erro: 'Método não permitido.' });
}
