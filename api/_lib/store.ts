import { Pool } from 'pg';

export interface RecadoItem {
  id: number;
  nome: string;
  texto: string;
  criado_em: string;
  resposta: string;
  visivel: boolean;
}

const SEED_RECADOS: RecadoItem[] = [
  {
    id: 1,
    nome: 'Higor do Amaral Fritz',
    texto: 'Bem-vindo ao novo portfólio! Agora rodando com React + Vite + Framer Motion no front e Vercel Functions na pasta api/. Deixe sua mensagem abaixo!',
    criado_em: '2026-12-07T12:00:00.000Z',
    resposta: 'Fique à vontade para testar as transições de página e explorar a API OpenAPI 3.0.',
    visivel: true,
  },
  {
    id: 2,
    nome: 'DATA Jr. · IFC Araquari',
    texto: 'Parabéns pela nova arquitetura desacoplada e pronta para deploy em 1 clique na Vercel!',
    criado_em: '2026-12-07T15:30:00.000Z',
    resposta: '',
    visivel: true,
  },
];

// Armazenamento em memória (usado como fallback quando DATABASE_URL não está configurado)
const memoryRecados: RecadoItem[] = [...SEED_RECADOS];
let nextMemoryId = memoryRecados.length + 1;

// Rate limiting em memória por IP
const lastRequestByIp = new Map<string, number>();
const hourlyCountByIp = new Map<string, { count: number; resetAt: number }>();

let pgPool: Pool | null = null;
let tableReady = false;

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: url,
      ssl: url.includes('localhost') || url.includes('127.0.0.1') ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pgPool;
}

async function ensureTable(pool: Pool): Promise<void> {
  if (tableReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_recados (
      id SERIAL PRIMARY KEY,
      nome VARCHAR(60) NOT NULL,
      texto VARCHAR(280) NOT NULL,
      criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      resposta TEXT DEFAULT '',
      visivel BOOLEAN NOT NULL DEFAULT TRUE
    );
  `);
  tableReady = true;
}

export function getStorageMode(): 'postgresql' | 'memory' {
  return process.env.DATABASE_URL?.trim() ? 'postgresql' : 'memory';
}

export function sanitizeText(input: unknown, maxLength: number): string {
  const raw = String(input ?? '');
  const withoutTags = raw.replace(/<[^>]*>?/gm, '');
  const withoutControl = withoutTags.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '');
  return withoutControl.trim().slice(0, maxLength);
}

export function hasBlockedContent(text: string): string | null {
  const lower = text.toLowerCase();
  if (/(https?:\/\/|www\.|\.ru\/|\.cn\/)/i.test(lower)) {
    return 'Links externos não são permitidos no mural.';
  }
  if (/(<script|javascript:|onerror=|onload=|\{\{.*\}\})/i.test(lower)) {
    return 'Conteúdo inválido detectado.';
  }
  return null;
}

export function checkRateLimit(ip: string, keyPrefix: string, minIntervalMs = 20_000, maxPerHour = 8): string | null {
  const now = Date.now();
  const key = `${keyPrefix}:${ip}`;
  const last = lastRequestByIp.get(key) ?? 0;
  if (now - last < minIntervalMs) {
    return 'Aguarde alguns segundos antes de enviar outra mensagem.';
  }

  const hourly = hourlyCountByIp.get(key);
  if (hourly && now < hourly.resetAt) {
    if (hourly.count >= maxPerHour) {
      return 'Limite de envios por hora atingido. Tente novamente mais tarde.';
    }
    hourly.count += 1;
  } else {
    hourlyCountByIp.set(key, { count: 1, resetAt: now + 3_600_000 });
  }

  lastRequestByIp.set(key, now);
  return null;
}

export async function listRecados(): Promise<RecadoItem[]> {
  const pool = getPool();
  if (pool) {
    try {
      await ensureTable(pool);
      const result = await pool.query<RecadoItem>(
        `SELECT id, nome, texto, criado_em, COALESCE(resposta, '') AS resposta, visivel
         FROM portfolio_recados
         WHERE visivel = TRUE
         ORDER BY criado_em DESC
         LIMIT 30`
      );
      return result.rows.map((row) => ({
        ...row,
        criado_em: new Date(row.criado_em).toISOString(),
      }));
    } catch (err) {
      console.error('Erro ao consultar PostgreSQL, usando fallback em memória:', err);
    }
  }

  return [...memoryRecados]
    .filter((item) => item.visivel)
    .sort((a, b) => new Date(b.criado_em).getTime() - new Date(a.criado_em).getTime())
    .slice(0, 30);
}

export async function createRecado(nome: string, texto: string): Promise<RecadoItem> {
  const pool = getPool();
  if (pool) {
    try {
      await ensureTable(pool);
      const result = await pool.query<RecadoItem>(
        `INSERT INTO portfolio_recados (nome, texto)
         VALUES ($1, $2)
         RETURNING id, nome, texto, criado_em, COALESCE(resposta, '') AS resposta, visivel`,
        [nome, texto]
      );
      const row = result.rows[0];
      return {
        ...row,
        criado_em: new Date(row.criado_em).toISOString(),
      };
    } catch (err) {
      console.error('Erro ao inserir no PostgreSQL, usando fallback em memória:', err);
    }
  }

  const novo: RecadoItem = {
    id: nextMemoryId++,
    nome,
    texto,
    criado_em: new Date().toISOString(),
    resposta: '',
    visivel: true,
  };
  memoryRecados.unshift(novo);
  return novo;
}

export async function saveContato(nome: string, email: string, assunto: string, mensagem: string): Promise<void> {
  const pool = getPool();
  if (!pool) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS portfolio_contatos (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(80) NOT NULL,
        email VARCHAR(120) NOT NULL,
        assunto VARCHAR(100) NOT NULL,
        mensagem TEXT NOT NULL,
        criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    await pool.query(
      `INSERT INTO portfolio_contatos (nome, email, assunto, mensagem) VALUES ($1, $2, $3, $4)`,
      [nome, email, assunto, mensagem]
    );
  } catch (err) {
    console.error('Erro ao salvar contato no PostgreSQL:', err);
  }
}

export async function pingStorage(): Promise<'connected' | 'memory'> {
  const pool = getPool();
  if (!pool) return 'memory';
  try {
    await pool.query('SELECT 1');
    return 'connected';
  } catch {
    return 'memory';
  }
}
