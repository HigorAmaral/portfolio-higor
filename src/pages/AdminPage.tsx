import { useCallback, useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, LogOut, Mail, MessageSquare, RefreshCw, Save, Trash2 } from 'lucide-react';

interface AdminRecado {
  id: number;
  nome: string;
  texto: string;
  criado_em: string;
  resposta: string;
  visivel: boolean;
}

interface AdminContato {
  id: number;
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  criado_em: string;
}

const TOKEN_KEY = 'portfolio_admin_token';

export function AdminPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [tab, setTab] = useState<'contatos' | 'recados'>('contatos');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recados, setRecados] = useState<AdminRecado[]>([]);
  const [contatos, setContatos] = useState<AdminContato[]>([]);
  const [replyDrafts, setReplyDrafts] = useState<Record<number, string>>({});

  const fetchAdminData = useCallback(
    async (authToken: string) => {
      if (!authToken) return;
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/admin', {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.erro || 'Acesso negado.');
          if (res.status === 401) {
            setToken('');
            try {
              sessionStorage.removeItem(TOKEN_KEY);
            } catch {
              // ignore
            }
          }
          return;
        }
        const recs = (data.recados || []) as AdminRecado[];
        setRecados(recs);
        setContatos((data.contatos || []) as AdminContato[]);
        const drafts: Record<number, string> = {};
        recs.forEach((r) => {
          drafts[r.id] = r.resposta || '';
        });
        setReplyDrafts(drafts);
      } catch {
        setError('Erro de conexão com /api/admin.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (token) {
      fetchAdminData(token);
    }
  }, [token, fetchAdminData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passwordInput.trim();
    if (!trimmed) return;
    try {
      sessionStorage.setItem(TOKEN_KEY, trimmed);
    } catch {
      // ignore
    }
    setToken(trimmed);
    setPasswordInput('');
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setRecados([]);
    setContatos([]);
    setError(null);
  };

  const handleSaveReply = async (recado: AdminRecado) => {
    const resposta = replyDrafts[recado.id] ?? '';
    const res = await fetch('/api/admin', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: recado.id, resposta }),
    });
    if (res.ok) {
      onNotify('Resposta salva!');
      fetchAdminData(token);
    } else {
      const data = await res.json();
      setError(data.erro || 'Falha ao salvar resposta.');
    }
  };

  const handleToggleVisible = async (recado: AdminRecado) => {
    const res = await fetch('/api/admin', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: recado.id, visivel: !recado.visivel }),
    });
    if (res.ok) {
      onNotify(recado.visivel ? 'Recado ocultado.' : 'Recado exibido.');
      fetchAdminData(token);
    }
  };

  const handleDelete = async (type: 'recado' | 'contato', id: number) => {
    const res = await fetch('/api/admin', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ type, id }),
    });
    if (res.ok) {
      onNotify(type === 'recado' ? 'Recado excluído.' : 'Contato excluído.');
      fetchAdminData(token);
    }
  };

  if (!token) {
    return (
      <div className="mx-auto max-w-md pt-12">
        <form onSubmit={handleLogin} className="editorial-panel space-y-5 p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
            <Lock className="h-3.5 w-3.5" />
            <span>ÁREA RESTRITA · ADMIN</span>
          </div>
          <h1 className="font-editorial text-2xl font-bold text-[var(--text)]">Painel de Gestão</h1>
          <p className="text-sm text-[var(--muted)]">
            Informe a senha configurada em <code className="text-[var(--text)]">ADMIN_PASSWORD</code> para ler contatos
            e gerenciar o mural de recados.
          </p>

          <input
            type="password"
            required
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Senha de administrador"
            className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
          />

          {error && <p className="font-mono-tech text-xs text-[var(--accent)]">{error}</p>}

          <button type="submit" className="btn-primary w-full py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest">
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8 pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
            PAINEL ADMINISTRATIVO
          </span>
          <h1 className="font-editorial mt-2 text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
            Contatos &amp; Mural
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchAdminData(token)}
            className="btn-outline px-3.5 py-2 font-mono-tech text-xs uppercase"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Atualizar
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-outline px-3.5 py-2 font-mono-tech text-xs uppercase"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair
          </button>
        </div>
      </div>

      {error && (
        <div className="border border-[var(--accent)] bg-[var(--accent-soft)] p-4 font-mono-tech text-xs text-[var(--text)]">
          {error}
        </div>
      )}

      {/* Abas */}
      <div className="flex gap-6 border-b border-[var(--line)]">
        <button
          type="button"
          onClick={() => setTab('contatos')}
          className={`flex items-center gap-2 border-b-2 pb-3 font-mono-tech text-xs uppercase tracking-wider transition ${
            tab === 'contatos'
              ? 'border-[var(--accent)] text-[var(--text)]'
              : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          Contatos ({contatos.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('recados')}
          className={`flex items-center gap-2 border-b-2 pb-3 font-mono-tech text-xs uppercase tracking-wider transition ${
            tab === 'recados'
              ? 'border-[var(--accent)] text-[var(--text)]'
              : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Mural de Recados ({recados.length})
        </button>
      </div>

      {tab === 'contatos' ? (
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {contatos.length === 0 ? (
            <p className="py-8 font-mono-tech text-xs text-[var(--muted)]">NENHUM CONTATO RECEBIDO AINDA.</p>
          ) : (
            contatos.map((c) => (
              <div key={c.id} className="space-y-2 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <strong className="font-editorial text-lg text-[var(--text)]">{c.nome}</strong>
                    <a
                      href={`mailto:${c.email}?subject=Re: ${encodeURIComponent(c.assunto)}`}
                      className="font-mono-tech text-xs text-[var(--accent)] hover:underline"
                    >
                      {c.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {new Date(c.criado_em).toLocaleString('pt-BR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete('contato', c.id)}
                      aria-label="Excluir contato"
                      className="p-1 text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="font-mono-tech text-xs uppercase text-[var(--accent-2)]">{c.assunto}</p>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{c.mensagem}</p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {recados.length === 0 ? (
            <p className="py-8 font-mono-tech text-xs text-[var(--muted)]">NENHUM RECADO NO MURAL.</p>
          ) : (
            recados.map((r) => (
              <div key={r.id} className="space-y-3 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <strong className="font-editorial text-lg text-[var(--text)]">{r.nome}</strong>
                    <span
                      className={`px-2 py-0.5 font-mono-tech text-[10px] uppercase ${
                        r.visivel
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {r.visivel ? 'Visível' : 'Oculto'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {new Date(r.criado_em).toLocaleDateString('pt-BR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleVisible(r)}
                      title={r.visivel ? 'Ocultar' : 'Exibir'}
                      className="border border-[var(--line)] p-1.5 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                    >
                      {r.visivel ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete('recado', r.id)}
                      title="Excluir"
                      className="border border-[var(--line)] p-1.5 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[var(--muted)]">{r.texto}</p>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={replyDrafts[r.id] ?? ''}
                    onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))}
                    placeholder="Escrever resposta pública do Higor..."
                    className="flex-1 border-b border-[var(--line)] bg-transparent py-2 text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveReply(r)}
                    className="btn-primary px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Salvar Resposta
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
