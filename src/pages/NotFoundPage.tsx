import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <div className="flex min-h-[68vh] flex-col justify-between border-b border-[var(--line)] py-12">
      <div>
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? 'ERROR 404 · PAGE NOT FOUND' : 'ERRO 404 · PÁGINA NÃO ENCONTRADA'}
        </span>
        <h1 className="font-editorial mt-4 text-[clamp(4.5rem,14vw,11rem)] leading-none font-extrabold tracking-tighter text-[var(--text)]">
          404<span className="font-serif-italic font-normal text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--muted)]">
          {lang === 'en'
            ? 'The route you tried to access does not exist or has been moved in this portfolio edition.'
            : 'A rota que você tentou acessar não existe ou foi movida nesta edição do portfólio.'}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest">
          {lang === 'en' ? 'Back to Home' : 'Voltar ao Início'}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          to="/projetos"
          className="btn-outline px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest"
        >
          {lang === 'en' ? 'View Projects' : 'Ver Projetos'}
        </Link>
      </div>
    </div>
  );
}
