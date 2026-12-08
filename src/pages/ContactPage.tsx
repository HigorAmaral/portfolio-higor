import { useState } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage({ onNotify }: { onNotify: (msg: string) => void }) {
  const { lang } = useLanguage();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [site, setSite] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onNotify(lang === 'en' ? `Copied ${PROFILE.email}` : `E-mail ${PROFILE.email} copiado!`);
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
        onNotify(lang === 'en' ? 'Message sent!' : 'Mensagem enviada!');
      }
    } catch {
      setError(lang === 'en' ? 'Network error.' : 'Falha de conexão ao enviar mensagem.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-12 pt-6">
      <div className="border-b border-[var(--line)] pb-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? '06 / DIRECT CONTACT' : '06 / CONTATO DIRETO'}
        </span>
        <h1 className="font-editorial mt-2 text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          {lang === 'en' ? "Let's Talk" : 'Vamos Conversar'}
          <span className="font-serif-italic font-normal text-[var(--accent)]">?</span>
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-editorial break-all text-lg font-bold text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] sm:text-2xl"
          >
            {PROFILE.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text)] hover:border-[var(--accent)]"
          >
            <Copy className="h-3 w-3" />
            {lang === 'en' ? 'Copy' : 'Copiar'}
          </button>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="editorial-panel space-y-5 p-6 lg:col-span-7">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)]">
            {lang === 'en' ? 'SEND A MESSAGE' : 'ENVIAR MENSAGEM'}
          </span>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder={lang === 'en' ? 'Your name' : 'Seu nome'}
              className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={lang === 'en' ? 'Your email' : 'Seu e-mail'}
              className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <input
            type="text"
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder={lang === 'en' ? 'Subject (e.g. Internship, Project)' : 'Assunto (ex: Estágio, Projeto Full-Stack)'}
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

          <textarea
            required
            rows={4}
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder={lang === 'en' ? 'Write your message...' : 'Escreva sua mensagem...'}
            className="w-full border-b border-[var(--line)] bg-transparent py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
          />

          {error && <p className="font-mono-tech text-xs text-[var(--accent)]">{error}</p>}
          {sentMessage && <p className="font-mono-tech text-xs text-emerald-500">{sentMessage}</p>}

          <button
            type="submit"
            disabled={sending}
            className="btn-primary px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest disabled:opacity-50"
          >
            {sending ? (lang === 'en' ? 'Sending...' : 'Enviando...') : lang === 'en' ? 'Send Message' : 'Enviar Mensagem'}
          </button>
        </form>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-5">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-4 transition hover:text-[var(--accent)]"
          >
            <span className="font-editorial text-lg font-bold">WhatsApp</span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)]">
              {PROFILE.telefone}
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href={PROFILE.curriculoUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Higor-do-Amaral-Fritz.pdf"
            className="flex items-center justify-between py-4 transition hover:text-[var(--accent)]"
          >
            <span className="font-editorial text-lg font-bold">
              {lang === 'en' ? 'Resume (PDF)' : 'Currículo (PDF)'}
            </span>
            <span className="font-mono-tech text-xs text-[var(--muted)]">DOWNLOAD ↓</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-4 transition hover:text-[var(--accent)]"
          >
            <span className="font-editorial text-lg font-bold">GitHub</span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)]">
              @HigorAmaral
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-4 transition hover:text-[var(--accent)]"
          >
            <span className="font-editorial text-lg font-bold">LinkedIn</span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)]">
              {lang === 'en' ? 'Profile' : 'Perfil'}
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <a
            href={PROFILE.lattes}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-4 transition hover:text-[var(--accent)]"
          >
            <span className="font-editorial text-lg font-bold">Lattes</span>
            <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)]">
              CNPq
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
