import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleHealthz } from './_lib/handlers.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ erro: 'Método não permitido.' });
  }
  const result = await handleHealthz();
  res.setHeader('Cache-Control', 'no-store');
  return res.status(result.status).json(result.body);
}
