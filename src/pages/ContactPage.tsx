import { useState } from 'react';
import { Copy, Download, ExternalLink, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [site, setSite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onNotify(`E-mail ${PROFILE.email} copiado!`);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentMessage(null);
    setSending(true);

    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, assunto, mensagem, site }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.erro || 'Não foi possível enviar a mensagem.');
      } else {
        setSentMessage(data.message || 'Mensagem enviada!');
        setNome('');
        setEmail('');
        setAssunto('');
        setMensagem('');
        onNotify('Mensagem enviada com sucesso!');
      }
    } catch {
      setError('Falha de conexão ao enviar mensagem.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-10 pt-4">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Contato Direto</span>
        <h1 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">Vamos Conversar?</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Procurando um estagiário ou desenvolvedor júnior dedicado em Sistemas de Informação, Full-Stack ou IA? Envie
          uma mensagem pelo formulário ou fale direto pelos canais abaixo.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="surface-card space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <input
            type="text"
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder="Assunto (ex: Vaga de Estágio / Projeto)"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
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

          <textarea
            required
            rows={4}
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder="Escreva sua mensagem..."
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
          />

          {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
          {sentMessage && <p className="text-xs font-medium text-emerald-400">{sentMessage}</p>}

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {sending ? 'Enviando...' : 'Enviar Mensagem'}
          </button>
        </form>

        <div className="space-y-4">
          <div className="surface-card space-y-3 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[var(--text)]">Canais Rápidos</h2>
            <div className="flex flex-col gap-2.5">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Conversar no WhatsApp
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <div className="flex gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex flex-1 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copiar e-mail"
                  className="inline-flex items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-3.5 text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <a
                href={PROFILE.curriculoUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Curriculo-Higor-do-Amaral-Fritz.pdf"
                className="inline-flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4 text-[var(--accent)]" />
                  Baixar Currículo Atualizado (PDF)
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.lattes}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                Currículo Lattes ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
