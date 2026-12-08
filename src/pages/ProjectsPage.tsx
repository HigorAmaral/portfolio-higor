import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, FileText, Search, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { TiltCard } from '../components/TiltCard';

interface ProjectsPageProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const CATEGORIES: { id: 'todos' | ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ia', label: 'IA & Pesquisa' },
  { id: 'frontend', label: 'Front-end & Mobile' },
];

export function ProjectsPage({ onOpenCaseStudy }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'todos' | ProjectCategory>('todos');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    return {
      todos: PROJECTS.length,
      fullstack: PROJECTS.filter((p) => p.categoria === 'fullstack').length,
      ia: PROJECTS.filter((p) => p.categoria === 'ia').length,
      frontend: PROJECTS.filter((p) => p.categoria === 'frontend').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = filter === 'todos' || p.categoria === filter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.nome.toLowerCase().includes(q) ||
        p.descricao.toLowerCase().includes(q) ||
        p.tecnologias.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <div className="space-y-8 pt-4">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Portfólio Técnico</span>
        <h1 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">Projetos & Sistemas</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Catálogo completo de aplicações em produção, ecossistemas Full-Stack, soluções com IA aplicada, apps Flutter e
          pesquisa científica. Clique em qualquer tecnologia para filtrar rapidamente.
        </p>
      </div>

      {/* Toolbar de Filtro e Busca */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active ? 'text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span className="relative z-10 rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                  {counts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar por stack ou nome..."
            className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2 pr-9 pl-10 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[var(--muted)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grid de Projetos */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center">
          <p className="text-sm text-[var(--muted)]">Nenhum projeto encontrado para &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('todos');
              setQuery('');
            }}
            className="mt-3 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <motion.div key={project.slug} layout transition={{ duration: 0.28 }}>
              <TiltCard className="h-full p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted)]">
                      <span className="truncate">{project.dominio}</span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 font-sans text-[10px] font-bold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {project.statusLabel}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                      <Sparkles className="h-3 w-3" />
                      {project.badge}
                    </span>

                    <h2 className="mt-2.5 text-xl font-bold text-[var(--text)]">{project.nome}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.descricao}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tecnologias.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => setQuery(tech)}
                          className="rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                    >
                      Estudo de Caso
                    </button>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Ao Vivo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]"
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
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-2)] hover:underline"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        PDF
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
