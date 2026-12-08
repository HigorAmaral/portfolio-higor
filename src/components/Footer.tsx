import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className="relative z-10 mt-20 border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="flex w-full flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <span className="font-editorial text-lg font-extrabold tracking-tight text-[var(--text)]">
            HIGOR FRITZ<span className="text-[var(--accent)]">.</span>
          </span>
          <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
            © {new Date().getFullYear()} · Araquari / Joinville, SC
          </p>
        </div>

        <div className="flex flex-wrap gap-5 font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
            GitHub ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
            LinkedIn ↗
          </a>
          <a href={PROFILE.lattes} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
            Lattes ↗
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent)]">
            {lang === 'en' ? 'Email ↗' : 'E-mail ↗'}
          </a>
        </div>
      </div>
    </footer>
  );
}
