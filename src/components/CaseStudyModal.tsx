import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Code2, ExternalLink, FileText, Sparkles, Target, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.estudoCaso.titulo}
        >
          <motion.div
            className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 md:p-8"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  Estudo de Caso
                </span>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                  {project.estudoCaso.badge}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[var(--text)]">{project.estudoCaso.titulo}</h3>

            <div className="mt-3 mb-6 flex flex-wrap gap-1.5">
              {project.tecnologias.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)]">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
                <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                  <Target className="h-4 w-4 text-[var(--accent)]" />O Desafio
                </h4>
                <p>{project.estudoCaso.desafio}</p>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
                <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                  <Sparkles className="h-4 w-4 text-[var(--accent-2)]" />A Solução Técnica & Arquitetura
                </h4>
                <p>{project.estudoCaso.solucao}</p>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
                <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                  <Check className="h-4 w-4 text-emerald-400" />
                  Resultados & Aprendizados
                </h4>
                <p>{project.estudoCaso.aprendizados}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Acessar no Ar
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <Code2 className="h-4 w-4" />
                  Código no GitHub
                </a>
              )}
              {project.pdf && (
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" />
                  Abrir PDF
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
