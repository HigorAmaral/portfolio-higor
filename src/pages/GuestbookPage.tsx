import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Recado {
  id: number;
  nome: string;
  texto: string;
  criado_em: string;
  resposta?: string;
}

interface HealthInfo {
  status: string;
  runtime: string;
  storage: string;
  database: string;
  responseTimeMs: number;
  version: string;
}

export function GuestbookPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const { lang } = useLanguage();
  const [recados, setRecados] = useState<Recado[]>([]);
  const [loading, setLoading] = useState(true);
  const [nome, setNome] = useState('');
  const [texto, setTexto] = useState('');
  const [site, setSite] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthInfo | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [recRes, healthRes] = await Promise.all([fetch('/api/recados'), fetch('/api/healthz')]);
      if (recRes.ok) {
        setRecados((await recRes.json()) as Recado[]);
      }
      if (healthRes.ok) {
        setHealth((await healthRes.json()) as HealthInfo);
      }
    } catch {
      setError(lang === 'en' ? 'Unable to reach API.' : 'Não foi possível conectar à API.');
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (texto.trim().length < 3) {
      setError(lang === 'en' ? 'Write at least 3 characters.' : 'Escreva pelo menos 3 caracteres.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/recados', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: nome.trim(), texto: texto.trim(), site }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.erro || 'Erro ao enviar recado.');
      } else {
        setTexto('');
        onNotify(lang === 'en' ? 'Note published!' : 'Recado publicado!');
        await loadData();
      }
    } catch {
      setError(lang === 'en' ? 'Network error.' : 'Falha de rede ao enviar recado.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-12 pt-6">
      <div className="border-b border-[var(--line)] pb-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? '05 / SERVERLESS BACK-END' : '05 / BACK-END SERVERLESS'}
        </span>
        <h1 className="font-editorial mt-2 text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          {lang === 'en' ? 'Guestbook & REST API' : 'Mural & API REST'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {lang === 'en'
            ? 'TypeScript endpoints inside /api/* running in the same Vite repository for 1-click Vercel deployment.'
            : 'Endpoints TypeScript em /api/* executando no mesmo repositório Vite para deploy em 1 clique na Vercel.'}
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <form onSubmit={handleSubmit} className="editorial-panel space-y-5 p-6">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)]">
              {lang === 'en' ? 'LEAVE A NOTE' : 'DEIXAR RECADO'}
            </span>

            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={50}
              placeholder={lang === 'en' ? 'Your name (optional)' : 'Seu nome (opcional)'}
              className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />

            <input
              type="text"
              value={site}
              onChange={(e) => setSite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                maxLength={280}
                rows={3}
                placeholder={lang === 'en' ? 'Write your message...' : 'Escreva sua mensagem...'}
                className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
              />
              <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px] text-[var(--muted)]">
                <span>
                  {error ? (
                    <span className="text-[var(--accent)]">{error}</span>
                  ) : lang === 'en' ? (
                    'SANITIZATION + RATE-LIMIT'
                  ) : (
                    'SANITIZAÇÃO + RATE-LIMIT'
                  )}
                </span>
                <span>{texto.length}/280</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="btn-primary px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-widest disabled:opacity-50"
            >
              {sending
                ? lang === 'en'
                  ? 'Publishing...'
                  : 'Publicando...'
                : lang === 'en'
                  ? 'Publish Note'
                  : 'Publicar Recado'}
            </button>
          </form>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {loading ? (
              <div className="py-6 font-mono-tech text-xs text-[var(--muted)]">
                {lang === 'en' ? 'LOADING NOTES...' : 'CARREGANDO RECADOS...'}
              </div>
            ) : (
              recados.map((item, idx) => (
                <div key={item.id} className="py-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs text-[var(--accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <strong className="font-editorial text-base font-bold text-[var(--text)]">{item.nome}</strong>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {new Date(item.criado_em).toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR')}
                    </span>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[var(--muted)]">{item.texto}</p>
                  {item.resposta && (
                    <div className="mt-3 ml-7 border-l-2 border-[var(--accent)] bg-[var(--surface)] px-3.5 py-2 text-xs text-[var(--text)]">
                      <span className="font-mono-tech font-semibold uppercase text-[var(--accent)]">Higor: </span>
                      {item.resposta}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="editorial-panel p-6 font-mono-tech text-xs">
            <span className="font-semibold uppercase tracking-widest text-[var(--text)]">
              {lang === 'en' ? 'TELEMETRY /API/HEALTHZ' : 'TELEMETRIA /API/HEALTHZ'}
            </span>
            {health ? (
              <div className="mt-4 divide-y divide-[var(--line)] text-[var(--muted)]">
                <div className="flex justify-between py-2.5">
                  <span>STATUS</span>
                  <span className="font-bold uppercase text-emerald-500">{health.status}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span>RUNTIME</span>
                  <span className="text-[var(--text)]">{health.runtime}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span>STORAGE</span>
                  <span className="text-[var(--text)]">{health.storage}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span>{lang === 'en' ? 'LATENCY' : 'LATÊNCIA'}</span>
                  <span className="text-[var(--text)]">{health.responseTimeMs} ms</span>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-[var(--muted)]">
                {lang === 'en' ? 'Checking /api/healthz...' : 'Consultando /api/healthz...'}
              </p>
            )}
          </div>

          <div className="editorial-panel p-6 font-mono-tech text-xs">
            <span className="font-semibold uppercase tracking-widest text-[var(--text)]">
              {lang === 'en' ? 'AVAILABLE ENDPOINTS' : 'ENDPOINTS DISPONÍVEIS'}
            </span>
            <ul className="mt-4 divide-y divide-[var(--line)]">
              <li className="py-2.5">
                <span className="text-emerald-500">GET</span> /api/healthz
              </li>
              <li className="py-2.5">
                <span className="text-emerald-500">GET</span> / <span className="text-[var(--accent)]">POST</span>{' '}
                /api/recados
              </li>
              <li className="py-2.5">
                <span className="text-[var(--accent)]">POST</span> /api/contato
              </li>
              <li className="py-2.5">
                <a
                  href="/api/openapi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                >
                  <span className="text-emerald-500">GET</span> /api/openapi
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
