import { useCallback, useEffect, useState } from 'react';
import { Activity, MessageSquare, Send, Terminal } from 'lucide-react';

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
  const [recados, setRecados] = useState<Recado[]>([]);
  const [loading, setLoading] = useState(true);
  const [nome, setNome] = useState('');
  const [texto, setTexto] = useState('');
  const [site, setSite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthInfo | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [recRes, healthRes] = await Promise.all([fetch('/api/recados'), fetch('/api/healthz')]);
      if (recRes.ok) {
        const data = (await recRes.json()) as Recado[];
        setRecados(data);
      }
      if (healthRes.ok) {
        setHealth((await healthRes.json()) as HealthInfo);
      }
    } catch {
      setError('Não foi possível conectar à API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (texto.trim().length < 3) {
      setError('Escreva pelo menos 3 caracteres.');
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
        onNotify('Recado publicado com sucesso!');
        await loadData();
      }
    } catch {
      setError('Falha de rede ao enviar recado.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-10 pt-4">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Back-end Integrado (api/)</span>
        <h1 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">Mural de Recados & API Serverless</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Back-end e front-end no mesmo repositório para deploy direto na Vercel. Deixe um recado abaixo ou inspecione
          o status ao vivo dos endpoints em <code className="text-[var(--accent)]">/api/*</code>.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Mural */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="surface-card space-y-4 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
              <MessageSquare className="h-4 w-4 text-[var(--accent)]" />
              Deixar um recado
            </div>

            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={50}
              placeholder="Seu nome (opcional)"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />

            {/* Honeypot invisível */}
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
                placeholder="Escreva uma mensagem, feedback ou oportunidade..."
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
              />
              <div className="mt-1 flex items-center justify-between text-xs text-[var(--muted)]">
                <span>{error ? <span className="text-rose-400">{error}</span> : 'Protegido por sanitização e rate-limit'}</span>
                <span>{texto.length}/280</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {sending ? 'Enviando...' : 'Publicar Recado'}
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <div className="surface-card rounded-2xl p-6 text-sm text-[var(--muted)]">Carregando recados...</div>
            ) : (
              recados.map((item) => (
                <div key={item.id} className="surface-card rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm font-bold text-[var(--text)]">{item.nome}</strong>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {new Date(item.criado_em).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.texto}</p>
                  {item.resposta && (
                    <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs text-[var(--text)]">
                      <span className="font-bold text-[var(--accent-2)]">Resposta do Higor: </span>
                      {item.resposta}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Painel da API Serverless */}
        <aside className="space-y-4">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
              <Activity className="h-4 w-4 text-emerald-400" />
              Telemetria da API Serverless
            </div>
            {health ? (
              <div className="mt-4 space-y-2.5 font-mono text-xs text-[var(--muted)]">
                <div className="flex justify-between border-b border-[var(--line)] pb-2">
                  <span>Status</span>
                  <span className="font-bold text-emerald-400">{health.status}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--line)] pb-2">
                  <span>Runtime</span>
                  <span className="text-[var(--text)]">{health.runtime}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--line)] pb-2">
                  <span>Storage</span>
                  <span className="text-[var(--text)]">{health.storage}</span>
                </div>
                <div className="flex justify-between">
                  <span>Latência</span>
                  <span className="text-[var(--text)]">{health.responseTimeMs} ms</span>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs text-[var(--muted)]">Consultando /api/healthz...</p>
            )}
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
              <Terminal className="h-4 w-4 text-[var(--accent)]" />
              Endpoints Disponíveis
            </div>
            <ul className="mt-4 space-y-2 font-mono text-xs">
              <li className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-2.5">
                <span className="font-bold text-emerald-400">GET</span> /api/healthz
              </li>
              <li className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-2.5">
                <span className="font-bold text-emerald-400">GET</span> /{' '}
                <span className="font-bold text-sky-400">POST</span> /api/recados
              </li>
              <li className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-2.5">
                <span className="font-bold text-sky-400">POST</span> /api/contato
              </li>
              <li className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-2.5">
                <a href="/api/openapi" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  <span className="font-bold text-emerald-400">GET</span> /api/openapi ↗
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
