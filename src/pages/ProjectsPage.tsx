import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, FileText, Search, X } from 'lucide-react';
import { getProjects, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface ProjectsPageProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function ProjectsPage({ onOpenCaseStudy }: ProjectsPageProps) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'todos' | ProjectCategory>('todos');
  const [query, setQuery] = useState('');

  const projects = useMemo(() => getProjects(lang), [lang]);

  const categories: { id: 'todos' | ProjectCategory; label: string }[] =
    lang === 'en'
      ? [
          { id: 'todos', label: 'All' },
          { id: 'fullstack', label: 'Full-Stack' },
          { id: 'ia', label: 'AI & Research' },
          { id: 'frontend', label: 'Front-end & Mobile' },
        ]
      : [
          { id: 'todos', label: 'Todos' },
          { id: 'fullstack', label: 'Full-Stack' },
          { id: 'ia', label: 'IA & Pesquisa' },
          { id: 'frontend', label: 'Front-end & Mobile' },
        ];

  const counts = useMemo(
    () => ({
      todos: projects.length,
      fullstack: projects.filter((p) => p.categoria === 'fullstack').length,
      ia: projects.filter((p) => p.categoria === 'ia').length,
      frontend: projects.filter((p) => p.categoria === 'frontend').length,
    }),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = filter === 'todos' || p.categoria === filter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.nome.toLowerCase().includes(q) ||
        p.descricao.toLowerCase().includes(q) ||
        p.tecnologias.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query, projects]);

  return (
    <div className="space-y-10 pt-6">
      <div className="border-b border-[var(--line)] pb-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? '02 / COMPLETE ARCHIVE' : '02 / ARQUIVO COMPLETO'}
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          {lang === 'en' ? 'Projects & Systems' : 'Projetos & Sistemas'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {lang === 'en'
            ? 'Production enterprise systems, generative AI applications, Flutter mobile apps, and scientific research. Click any technology tag to filter.'
            : 'Sistemas corporativos em produção, aplicações com IA generativa, aplicativos mobile Flutter e pesquisa científica. Clique em qualquer tecnologia para filtrar.'}
        </p>
      </div>

      {/* Filtros e Busca */}
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-5 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`relative shrink-0 pb-2 font-mono-tech text-xs uppercase tracking-wider transition ${
                  active ? 'text-[var(--text)]' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {cat.label} ({counts[cat.id]})
                {active && (
                  <motion.span
                    layoutId="project-tab-line"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'en' ? 'Filter by stack or name...' : 'Filtrar por stack ou nome...'}
            className="w-full border-b border-[var(--line)] bg-transparent py-2 pr-7 pl-6 font-mono-tech text-xs text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'en' ? 'Clear search' : 'Limpar busca'}
              className="absolute top-1/2 right-0 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[var(--accent)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-panel p-10 text-center">
          <p className="font-mono-tech text-xs text-[var(--muted)]">
            {lang === 'en' ? `NO PROJECTS FOUND FOR "${query}".` : `NENHUM PROJETO ENCONTRADO PARA "${query}".`}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('todos');
              setQuery('');
            }}
            className="btn-primary mt-4 px-4 py-2 font-mono-tech text-xs font-semibold uppercase"
          >
            {lang === 'en' ? 'Reset filters' : 'Resetar filtros'}
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 2xl:grid-cols-3"
        >
          {filtered.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-between gap-6 bg-[var(--bg)] p-5 transition-colors hover:bg-[var(--surface)] sm:p-6"
            >
              <div className="min-w-0">
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3 font-mono-tech text-[11px] text-[var(--muted)]">
                  <span className="min-w-0 truncate">
                    <strong className="text-[var(--accent)]">{String(idx + 1).padStart(2, '0')}</strong> ·{' '}
                    {project.dominio}
                  </span>
                  <span className="shrink-0 uppercase text-[var(--text)]">{project.statusLabel}</span>
                </div>

                {project.preview && (
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="group mb-4 block w-full overflow-hidden border border-[var(--line)] bg-[var(--surface-elevated)]"
                  >
                    <img
                      src={project.preview}
                      alt={lang === 'en' ? `Preview of ${project.nome}` : `Preview de ${project.nome}`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                )}

                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent-2)]">
                  {project.badge}
                </span>

                <h2 className="font-editorial mt-2 text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {project.nome}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{project.descricao}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tecnologias.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setQuery(tech)}
                      className="border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-4 font-mono-tech text-xs uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="btn-primary px-3.5 py-2 font-semibold"
                >
                  {lang === 'en' ? 'Case Study' : 'Estudo de Caso'}
                </button>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {lang === 'en' ? 'Live' : 'Ao Vivo'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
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
                    className="inline-flex items-center gap-1 text-[var(--accent-2)] hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    PDF
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
    </div>
  );
}
