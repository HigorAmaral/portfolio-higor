import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, ExternalLink, GraduationCap, MapPin, MessageSquare, Sparkles } from 'lucide-react';
import { HERO_STATS, MARQUEE_STACK, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { TiltCard } from '../components/TiltCard';

interface HomePageProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function HomePage({ onOpenCaseStudy }: HomePageProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = PROFILE.typewriterRoles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && typed.length < target.length) {
      timeout = setTimeout(() => setTyped(target.slice(0, typed.length + 1)), 58);
    } else if (!deleting && typed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(target.slice(0, typed.length - 1)), 30);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % PROFILE.typewriterRoles.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [typed, deleting, roleIdx]);

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="pt-4 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {PROFILE.disponibilidade}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 text-xs font-medium text-[var(--muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {PROFILE.localizacao}
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">Olá, eu sou</p>
              <h1 className="mt-1 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
                {PROFILE.nome}
              </h1>
            </div>

            <div className="flex min-h-[2rem] flex-wrap items-center gap-2 text-lg font-semibold text-[var(--text)] sm:text-xl">
              <span className="text-[var(--muted)]">Construindo</span>
              <span className="gradient-text font-display">
                {typed}
                <span className="typing-cursor ml-0.5 text-[var(--accent)]">|</span>
              </span>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)]">{PROFILE.resumoHero}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/projetos"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Explorar Projetos ({PROJECTS.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={PROFILE.curriculoUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Curriculo-Higor-do-Amaral-Fritz.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" />
                Currículo (PDF)
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <MessageSquare className="h-4 w-4 text-[var(--accent-2)]" />
                Vamos conversar
              </Link>
            </div>
          </motion.div>

          {/* Retrato Squircle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative h-56 w-56 rounded-[34px] bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] p-1 shadow-2xl sm:h-64 sm:w-64">
              <img
                src={PROFILE.avatar}
                alt={`Foto de ${PROFILE.nome}`}
                className="h-full w-full rounded-[30px] border-4 border-[var(--surface)] bg-[var(--surface)] object-cover"
              />
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -top-3 -right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[var(--text)]"
              >
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                BSI · IFC
              </motion.span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -bottom-3 -left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[var(--text)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                Cofundador DATA Jr.
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* Métricas */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + idx * 0.06 }}
              className="border-l-2 border-[var(--accent)] pl-4"
            >
              <div className="font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">{stat.valor}</div>
              <div className="text-xs font-medium text-[var(--muted)] sm:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee de Stack */}
      <section className="marquee-wrap overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] py-3.5">
        <div className="marquee-track flex items-center gap-6">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Bento Grid dos Projetos Flagship */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Seleção Flagship</span>
            <h2 className="mt-1 text-2xl font-bold text-[var(--text)] sm:text-3xl">Projetos em Destaque</h2>
          </div>
          <Link
            to="/projetos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Ver todos os {PROJECTS.length} projetos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <TiltCard key={project.slug} className="p-6">
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      {project.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">{project.dominio}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text)]">{project.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.descricao}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tecnologias.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--line)] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--accent)] hover:text-white"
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
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
}
