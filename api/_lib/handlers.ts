import { timingSafeEqual } from 'node:crypto';
import {
  checkRateLimit,
  createRecado,
  deleteContatoAdmin,
  deleteRecadoAdmin,
  getStorageMode,
  hasBlockedContent,
  listAllRecadosAdmin,
  listContatosAdmin,
  listRecados,
  pingStorage,
  sanitizeText,
  saveContato,
  updateRecadoAdmin,
} from './store.js';

export interface ApiResult {
  status: number;
  body: unknown;
}

export const OPENAPI_SPEC = {
  openapi: '3.0.3',
  info: {
    title: 'Portfólio Higor do Amaral Fritz · Serverless API',
    version: '2.0.0',
    description:
      'API REST serverless integrada ao portfólio (Vercel Functions + Vite), com suporte a Mural de Recados, Formulário de Contato e Health Check.',
    contact: {
      name: 'Higor do Amaral Fritz',
      email: 'amarahigor@gmail.com',
      url: 'https://github.com/HigorAmaral',
    },
  },
  servers: [
    {
      url: '/',
      description: 'Origem atual (Vercel Production / Vite Dev)',
    },
  ],
  paths: {
    '/api/healthz': {
      get: {
        summary: 'Health check da API e armazenamento',
        responses: {
          '200': {
            description: 'Serviço operacional',
          },
        },
      },
    },
    '/api/recados': {
      get: {
        summary: 'Lista os últimos 30 recados visíveis do mural',
        responses: {
          '200': {
            description: 'Lista de recados em JSON',
          },
        },
      },
      post: {
        summary: 'Publica um novo recado no mural',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nome', 'texto'],
                properties: {
                  nome: { type: 'string', maxLength: 50 },
                  texto: { type: 'string', maxLength: 280 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Recado criado' },
          '400': { description: 'Erro de validação' },
          '429': { description: 'Rate limit excedido' },
        },
      },
    },
    '/api/contato': {
      post: {
        summary: 'Envia uma mensagem de contato profissional',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nome', 'email', 'mensagem'],
                properties: {
                  nome: { type: 'string', maxLength: 80 },
                  email: { type: 'string', format: 'email' },
                  assunto: { type: 'string', maxLength: 100 },
                  mensagem: { type: 'string', maxLength: 1000 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Mensagem recebida' },
          '400': { description: 'Campos inválidos' },
          '429': { description: 'Rate limit excedido' },
        },
      },
    },
    '/api/openapi': {
      get: {
        summary: 'Retorna a especificação OpenAPI 3.0 em JSON',
        responses: {
          '200': { description: 'Documento OpenAPI 3.0' },
        },
      },
    },
  },
};

export async function handleHealthz(): Promise<ApiResult> {
  const started = performance.now();
  const db = await pingStorage();
  const responseTimeMs = Number((performance.now() - started).toFixed(2));

  return {
    status: 200,
    body: {
      status: 'healthy',
      runtime: 'vercel-serverless',
      storage: getStorageMode(),
      database: db,
      responseTimeMs,
      timestamp: new Date().toISOString(),
      version: '2.0.0',
    },
  };
}

export async function handleRecadosGet(): Promise<ApiResult> {
  const itens = await listRecados();
  return {
    status: 200,
    body: itens,
  };
}

export async function handleRecadosPost(payload: Record<string, unknown>, ip: string): Promise<ApiResult> {
  if (payload.site) {
    return { status: 201, body: { ok: true } };
  }

  const nome = sanitizeText(payload.nome, 50) || 'Visitante';
  const texto = sanitizeText(payload.texto, 280);

  if (!texto || texto.length < 3) {
    return { status: 400, body: { erro: 'Escreva um recado com pelo menos 3 caracteres.' } };
  }

  const blocked = hasBlockedContent(`${nome} ${texto}`);
  if (blocked) {
    return { status: 400, body: { erro: blocked } };
  }

  const rateError = checkRateLimit(ip, 'recados', 15_000, 10);
  if (rateError) {
    return { status: 429, body: { erro: rateError } };
  }

  const item = await createRecado(nome, texto);
  return {
    status: 201,
    body: { ok: true, recado: item },
  };
}

export async function handleContatoPost(payload: Record<string, unknown>, ip: string): Promise<ApiResult> {
  if (payload.site) {
    return { status: 200, body: { ok: true, message: 'Mensagem recebida com sucesso!' } };
  }

  const nome = sanitizeText(payload.nome, 80);
  const email = sanitizeText(payload.email, 120);
  const assunto = sanitizeText(payload.assunto, 100) || 'Contato via Portfólio';
  const mensagem = sanitizeText(payload.mensagem, 1000);

  if (!nome || nome.length < 2) {
    return { status: 400, body: { erro: 'Informe seu nome completo.' } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { erro: 'Informe um e-mail válido.' } };
  }
  if (!mensagem || mensagem.length < 10) {
    return { status: 400, body: { erro: 'Escreva uma mensagem com pelo menos 10 caracteres.' } };
  }

  const rateError = checkRateLimit(ip, 'contato', 20_000, 6);
  if (rateError) {
    return { status: 429, body: { erro: rateError } };
  }

  await saveContato(nome, email, assunto, mensagem);

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'amarahigor@gmail.com';
  if (resendKey) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Higor Fritz <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `[Portfólio] ${assunto} — ${nome}`,
          text: `Nome: ${nome}\nE-mail: ${email}\nAssunto: ${assunto}\n\nMensagem:\n${mensagem}`,
        }),
      });
    } catch (err) {
      console.error('Falha ao enviar e-mail via Resend:', err);
    }
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**Novo contato no Portfólio**\n**Nome:** ${nome}\n**E-mail:** ${email}\n**Assunto:** ${assunto}\n**Mensagem:**\n${mensagem}`,
          nome,
          email,
          assunto,
          mensagem,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      console.error('Falha ao enviar webhook de contato:', err);
    }
  }

  return {
    status: 200,
    body: {
      ok: true,
      message: `Obrigado, ${nome}! Sua mensagem foi recebida e responderei em breve.`,
    },
  };
}

export function handleOpenApi(): ApiResult {
  return {
    status: 200,
    body: OPENAPI_SPEC,
  };
}

function verifyAdminAuth(authHeader?: string): ApiResult | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (!configured) {
    return {
      status: 503,
      body: { erro: 'ADMIN_PASSWORD não configurada nas variáveis de ambiente.' },
    };
  }
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const a = Buffer.from(token);
  const b = Buffer.from(configured);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { status: 401, body: { erro: 'Senha inválida.' } };
  }
  return null;
}

export async function handleAdminGet(authHeader?: string): Promise<ApiResult> {
  const authError = verifyAdminAuth(authHeader);
  if (authError) return authError;

  const [recados, contatos] = await Promise.all([listAllRecadosAdmin(), listContatosAdmin()]);
  return { status: 200, body: { recados, contatos } };
}

export async function handleAdminPatch(
  authHeader: string | undefined,
  payload: Record<string, unknown>
): Promise<ApiResult> {
  const authError = verifyAdminAuth(authHeader);
  if (authError) return authError;

  const id = Number(payload.id);
  if (!Number.isInteger(id) || id <= 0) {
    return { status: 400, body: { erro: 'ID inválido.' } };
  }

  const fields: { resposta?: string; visivel?: boolean } = {};
  if (payload.resposta !== undefined) {
    fields.resposta = sanitizeText(payload.resposta, 400);
  }
  if (typeof payload.visivel === 'boolean') {
    fields.visivel = payload.visivel;
  }

  const updated = await updateRecadoAdmin(id, fields);
  if (!updated) {
    return { status: 404, body: { erro: 'Recado não encontrado.' } };
  }
  return { status: 200, body: { ok: true, recado: updated } };
}

export async function handleAdminDelete(
  authHeader: string | undefined,
  payload: Record<string, unknown>
): Promise<ApiResult> {
  const authError = verifyAdminAuth(authHeader);
  if (authError) return authError;

  const id = Number(payload.id);
  const type = String(payload.type || '');
  if (!Number.isInteger(id) || id <= 0 || (type !== 'recado' && type !== 'contato')) {
    return { status: 400, body: { erro: 'Parâmetros inválidos.' } };
  }

  if (type === 'recado') {
    await deleteRecadoAdmin(id);
  } else {
    await deleteContatoAdmin(id);
  }
  return { status: 200, body: { ok: true } };
}
