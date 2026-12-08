import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleOpenApi } from './_lib/handlers.js';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ erro: 'Método não permitido.' });
  }
  const result = handleOpenApi();
  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(result.status).json(result.body);
}
