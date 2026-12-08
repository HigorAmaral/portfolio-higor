import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { PROFILE, getProjects, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function HomePage({ onOpenCaseStudy }: HomePageProps) {
  const { lang } = useLanguage();
  const [roleIdx, setRoleIdx] = useState(0);

  const roles = lang === 'en' ? PROFILE.typewriterRolesEn : PROFILE.typewriterRoles;
  const projects = getProjects(lang);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % roles.length);
    }, 3200);
    return () => clearInterval(id);
  }, [roles.length]);

  const selectedProjects = projects.slice(0, 5);

  return (
    <div className="space-y-16 pt-6 sm:space-y-20 sm:pt-10">
      {/* Hero Split Assimétrico 12 Colunas */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-8">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2.5 border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>
                {lang === 'en'
                  ? 'AVAILABLE FOR INTERNSHIP · BRAZIL & REMOTE'
                  : 'DISPONÍVEL PARA ESTÁGIO · ARAQUARI / JOINVILLE & REMOTO'}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
              className="font-editorial text-[clamp(2.8rem,5.8vw,5.75rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-[var(--text)]"
            >
              Higor
              <br />
              do Amaral{' '}
              <span className="font-serif-italic font-normal tracking-normal text-[var(--accent)]">Fritz.</span>
            </motion.h1>

            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--muted)] sm:text-xs">
              {lang === 'en' ? 'FOCUS' : 'FOCO'} — <span className="text-[var(--text)]">{roles[roleIdx % roles.length]}</span>
            </p>
          </div>

          <div className="space-y-6 border-t border-[var(--line)] pt-6">
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base lg:text-lg">
              {lang === 'en' ? PROFILE.resumoHeroEn : PROFILE.resumoHero}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/projetos"
                className="btn-primary px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest"
              >
                {lang === 'en' ? `Explore Projects (${projects.length})` : `Explorar Projetos (${projects.length})`}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={PROFILE.curriculoUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Curriculo-Higor-do-Amaral-Fritz.pdf"
                className="btn-outline px-4 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest"
              >
                {lang === 'en' ? 'Download Resume' : 'Baixar CV'}
                <ArrowDownToLine className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/contato"
                className="btn-outline px-4 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest"
              >
                {lang === 'en' ? 'Contact' : 'Contato'}
              </Link>
            </div>
          </div>
        </div>

        {/* Retrato Compacto Nítido e Colorido */}
        <div className="flex justify-start lg:col-span-4 lg:justify-end">
          <figure className="editorial-panel w-56 p-2.5 sm:w-64 lg:w-72">
            <div className="aspect-square w-full overflow-hidden bg-[var(--surface-elevated)]">
              <img
                src={`${PROFILE.avatar}?size=460`}
                alt={PROFILE.nome}
                width={288}
                height={288}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
              <span>BSI · IFC ARAQUARI</span>
              <span className="text-[var(--accent)]">DATA JR.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Índice Interativo de Projetos Selecionados */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
              {lang === 'en' ? '01 / SELECTED INDEX' : '01 / ÍNDICE SELECIONADO'}
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[var(--text)] sm:text-3xl">
              {lang === 'en' ? 'Production Projects' : 'Projetos em Produção'}
            </h2>
          </div>
          <Link
            to="/projetos"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text)] transition hover:text-[var(--accent)]"
          >
            {lang === 'en' ? `View all (${projects.length})` : `Ver todos (${projects.length})`}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
          {selectedProjects.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="group relative flex w-full flex-col gap-3 border-l-2 border-transparent py-5 text-left transition-all duration-200 hover:border-l-[var(--accent)] hover:bg-[var(--surface)] sm:flex-row sm:items-center sm:justify-between sm:px-4"
            >
              <div className="flex items-baseline gap-3 sm:gap-6">
                <span className="font-mono-tech shrink-0 text-xs font-semibold text-[var(--accent)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="font-editorial text-lg font-bold text-[var(--text)] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[var(--accent)] sm:text-2xl">
                    {project.nome}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">{project.badge}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pl-7 sm:shrink-0 sm:pl-0">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {project.tecnologias.slice(0, 3).join(' · ')}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Faixa de Navegação Editorial */}
      <section className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
        <Link
          to="/sobre"
          className="group flex flex-col justify-between gap-6 bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--surface)]"
        >
          <span className="font-mono-tech text-xs text-[var(--accent)]">
            {lang === 'en' ? '03 / PROFILE' : '03 / PERFIL'}
          </span>
          <div className="flex items-end justify-between">
            <span className="font-editorial text-2xl font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
              {lang === 'en' ? 'About & Stack' : 'Sobre & Stack'}
            </span>
            <ArrowUpRight className="h-5 w-5 text-[var(--muted)] group-hover:text-[var(--accent)]" />
          </div>
        </Link>

        <Link
          to="/trajetoria"
          className="group flex flex-col justify-between gap-6 bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--surface)]"
        >
          <span className="font-mono-tech text-xs text-[var(--accent)]">
            {lang === 'en' ? '04 / HISTORY' : '04 / HISTÓRICO'}
          </span>
          <div className="flex items-end justify-between">
            <span className="font-editorial text-2xl font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
              {lang === 'en' ? 'Journey & IFC' : 'Trajetória & IFC'}
            </span>
            <ArrowUpRight className="h-5 w-5 text-[var(--muted)] group-hover:text-[var(--accent)]" />
          </div>
        </Link>

        <Link
          to="/contato"
          className="group flex flex-col justify-between gap-6 bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--accent)]"
        >
          <span className="font-mono-tech text-xs text-[var(--accent)] group-hover:text-white">
            {lang === 'en' ? '06 / CONTACT' : '06 / CONTATO'}
          </span>
          <div className="flex items-end justify-between">
            <span className="font-editorial text-2xl font-bold text-[var(--text)] group-hover:text-white">
              {lang === 'en' ? "Let's Talk" : 'Vamos Conversar'}
            </span>
            <ArrowUpRight className="h-5 w-5 text-[var(--muted)] group-hover:text-white" />
          </div>
        </Link>
      </section>
    </div>
  );
}
