import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [storageMode, setStorageMode] = useState<string>('serverless');

  useEffect(() => {
    let active = true;
    fetch('/api/healthz')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!active) return;
        setApiOnline(data.status === 'healthy');
        if (data.storage) setStorageMode(data.storage);
      })
      .catch(() => {
        if (active) setApiOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="relative z-10 mt-16 border-t border-[var(--line)] py-8 text-center text-sm text-[var(--muted)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4">
        <Link
          to="/recados"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              apiOnline === false ? 'bg-amber-400' : 'bg-emerald-400'
            }`}
          />
          <span>
            {apiOnline === false
              ? 'API Serverless · Modo Offline'
              : `API Vercel Serverless Online · Storage: ${storageMode}`}
          </span>
        </Link>

        <p>
          © {new Date().getFullYear()} {PROFILE.nome} · Araquari / Joinville, SC
        </p>
        <p className="text-xs">
          React 19 + Vite + TypeScript + Framer Motion + Vercel Functions ·{' '}
          <a href="/api/openapi" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--accent)]">
            OpenAPI 3.0 JSON
          </a>
        </p>
      </div>
    </footer>
  );
}
