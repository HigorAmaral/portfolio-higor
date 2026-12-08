import { getFocusPillars, getSkills, PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { lang } = useLanguage();
  const pillars = getFocusPillars(lang);
  const skills = getSkills(lang);

  return (
    <div className="space-y-16 pt-6">
      <div className="border-b border-[var(--line)] pb-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? '03 / PROFILE & SPECIFICATIONS' : '03 / PERFIL & ESPECIFICAÇÕES'}
        </span>
        <h1 className="font-editorial mt-2 text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          {lang === 'en' ? 'About & Stack' : 'Sobre & Stack'}
        </h1>
      </div>

      {/* Spread Editorial 12 Colunas */}
      <section className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <blockquote className="font-serif-italic text-3xl leading-snug text-[var(--text)] sm:text-4xl">
            {lang === 'en'
              ? '"Clean code, solid architecture, and organized workflows to bring real systems to life."'
              : '"Código limpo, arquitetura sólida e processos organizados para tirar sistemas reais do papel."'}
          </blockquote>

          <div className="border border-[var(--line)] bg-[var(--surface)] p-4 font-mono-tech text-xs text-[var(--muted)]">
            <div className="flex justify-between gap-4 border-b border-[var(--line)] py-2">
              <span>{lang === 'en' ? 'LOCATION' : 'BASE'}</span>
              <span className="text-right text-[var(--text)]">
                {lang === 'en' ? PROFILE.localizacaoEn : PROFILE.localizacao}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--line)] py-2">
              <span>{lang === 'en' ? 'EDUCATION' : 'FORMAÇÃO'}</span>
              <span className="text-[var(--text)]">BSI · IFC Araquari</span>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <span>{lang === 'en' ? 'ROLE' : 'ATUAÇÃO'}</span>
              <span className="text-[var(--accent)]">
                {lang === 'en' ? 'Co-founder DATA Jr.' : 'Cofundador DATA Jr.'}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-[var(--muted)] lg:col-span-7">
          {lang === 'en' ? (
            <>
              <p>
                I am <strong className="text-[var(--text)]">Higor do Amaral Fritz</strong>, an{' '}
                <strong className="text-[var(--text)]">Information Systems</strong> undergraduate at Instituto Federal
                Catarinense (IFC – Araquari), with a completed Technical Degree in{' '}
                <strong className="text-[var(--text)]">IT for the Web</strong> from the same institution.
              </p>
              <p>
                I serve as <strong className="text-[var(--text)]">Co-founder of DATA Jr.</strong> (Junior Enterprise at
                IFC Araquari) and build complete web and mobile platforms — from{' '}
                <strong className="text-[var(--text)]">22-module ERPs/CRMs and POS systems</strong> in TypeScript, React,
                Next.js, and PostgreSQL to <strong className="text-[var(--text)]">Python/Django REST</strong> APIs,{' '}
                <strong className="text-[var(--text)]">Flutter</strong> apps, and{' '}
                <strong className="text-[var(--text)]">Artificial Intelligence (Google Gemini)</strong> solutions.
              </p>
              <p>
                Combining hands-on industrial logistics experience at TAF Plásticos with academic research (a{' '}
                <strong className="text-[var(--text)]">systematic review of 50 papers in LaTeX and BPMN</strong>), I
                pair operational discipline with modern software engineering.
              </p>
            </>
          ) : (
            <>
              <p>
                Sou <strong className="text-[var(--text)]">Higor do Amaral Fritz</strong>, graduando em{' '}
                <strong className="text-[var(--text)]">Sistemas de Informação</strong> no Instituto Federal Catarinense
                (IFC – Campus Araquari), com formação técnica integrada em{' '}
                <strong className="text-[var(--text)]">Informática para Internet</strong> concluída na mesma
                instituição.
              </p>
              <p>
                Atuo como <strong className="text-[var(--text)]">Cofundador da DATA Jr.</strong> (Empresa Júnior em
                estruturação no IFC Araquari) e desenvolvo sistemas web e mobile completos — desde{' '}
                <strong className="text-[var(--text)]">ERPs/CRMs de 22 módulos e PDVs</strong> em TypeScript, React,
                Next.js e PostgreSQL até APIs em <strong className="text-[var(--text)]">Python/Django REST</strong>,
                apps <strong className="text-[var(--text)]">Flutter</strong> e soluções com{' '}
                <strong className="text-[var(--text)]">Inteligência Artificial (Google Gemini)</strong>.
              </p>
              <p>
                Com vivência industrial prática na TAF Indústria de Plásticos e pesquisa acadêmica com{' '}
                <strong className="text-[var(--text)]">revisão sistemática de 50 artigos em LaTeX e BPMN</strong>, uno
                visão de processos, disciplina operacional e engenharia de software.
              </p>
            </>
          )}
        </div>
      </section>

      {/* 4 Disciplinas Numeradas */}
      <section className="space-y-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? 'CORE DISCIPLINES' : 'DISCIPLINAS DE ATUAÇÃO'}
        </span>
        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
          {pillars.map((pillar, idx) => (
            <div key={pillar.titulo} className="bg-[var(--bg)] p-6 sm:p-8">
              <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-editorial mt-2 text-xl font-bold text-[var(--text)]">{pillar.titulo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{pillar.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ficha Técnica Tabular */}
      <section className="space-y-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? 'TECHNICAL SPECIFICATION' : 'ESPECIFICAÇÃO TÉCNICA'}
        </span>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {skills.map((group) => (
            <div key={group.titulo} className="grid gap-4 py-6 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent-2)]">
                  {group.subtitulo}
                </span>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[var(--text)]">{group.titulo}</h3>
              </div>

              <div className="space-y-3 md:col-span-8">
                <p className="text-sm text-[var(--muted)]">{group.descricao}</p>
                <div className="flex flex-wrap gap-2">
                  {group.tecnologias.map((t) => (
                    <span
                      key={t.nome}
                      className={`px-3 py-1 font-mono-tech text-xs ${
                        t.core
                          ? 'border border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text)]'
                          : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
                      }`}
                    >
                      {t.nome}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
