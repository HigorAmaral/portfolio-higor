import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, FileText, Link2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function CaseStudyModal({ project, onClose, onNotify }: CaseStudyModalProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const copyShareLink = async () => {
    if (!project) return;
    const url = `${window.location.origin}/projetos?projeto=${encodeURIComponent(project.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      onNotify(lang === 'en' ? 'Case study link copied!' : 'Link do estudo de caso copiado!');
    } catch {
      onNotify(url);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.estudoCaso.titulo}
        >
          <motion.div
            className="editorial-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.76, 0, 0.24, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  {lang === 'en' ? 'CASE STUDY' : 'ESTUDO DE CASO'} · {project.estudoCaso.badge}
                </span>
                <h3 className="font-editorial text-2xl font-bold tracking-tight text-[var(--text)]">
                  {project.estudoCaso.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close modal' : 'Fechar modal'}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.preview && (
              <div className="mb-5 overflow-hidden border border-[var(--line)] bg-[var(--surface-elevated)]">
                <img
                  src={project.preview}
                  alt={project.nome}
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>
            )}

            <div className="mb-6 flex flex-wrap gap-1.5">
              {project.tecnologias.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm leading-relaxed text-[var(--muted)]">
              <div className="py-4">
                <h4 className="mb-1.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)]">
                  {lang === 'en' ? '01 / The Challenge' : '01 / O Desafio'}
                </h4>
                <p>{project.estudoCaso.desafio}</p>
              </div>

              <div className="py-4">
                <h4 className="mb-1.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)]">
                  {lang === 'en' ? '02 / Architecture & Solution' : '02 / Arquitetura & Solução'}
                </h4>
                <p>{project.estudoCaso.solucao}</p>
              </div>

              <div className="py-4">
                <h4 className="mb-1.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)]">
                  {lang === 'en' ? '03 / Results & Learnings' : '03 / Resultados & Aprendizados'}
                </h4>
                <p>{project.estudoCaso.aprendizados}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  {lang === 'en' ? 'Open Live' : 'Acessar no Ar'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
              {project.pdf && (
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <FileText className="h-3.5 w-3.5" />
                  PDF
                </a>
              )}
              <button
                type="button"
                onClick={copyShareLink}
                className="btn-outline ml-auto px-3.5 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <Link2 className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Copy Link' : 'Copiar Link'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
