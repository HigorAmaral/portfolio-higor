import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Sparkles, Workflow } from 'lucide-react';
import { FOCUS_PILLARS, SKILLS } from '../data/portfolio';
import { TiltCard } from '../components/TiltCard';

const PILLAR_ICONS = [Code2, Sparkles, Layers, Workflow];

export function AboutPage() {
  return (
    <div className="space-y-12 pt-4">
      <section className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Perfil & Competências</span>
        <h1 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">Sobre Mim</h1>

        <div className="surface-card space-y-4 rounded-3xl border-l-4 border-l-[var(--accent)] p-6 text-sm leading-relaxed text-[var(--muted)] sm:p-8 sm:text-base">
          <p>
            Sou <strong className="text-[var(--text)]">Higor do Amaral Fritz</strong>, estudante de{' '}
            <strong className="text-[var(--text)]">Bacharelado em Sistemas de Informação</strong> no Instituto Federal
            Catarinense (IFC – Campus Araquari), com formação técnica integrada em{' '}
            <strong className="text-[var(--text)]">Informática para Internet</strong> concluída na mesma instituição.
          </p>
          <p>
            Atuo como <strong className="text-[var(--text)]">Cofundador da DATA Jr.</strong> (Empresa Júnior em
            estruturação no IFC Araquari) e desenvolvo sistemas web e mobile completos — desde{' '}
            <strong className="text-[var(--text)]">ERPs/CRMs de 22 módulos e PDVs</strong> em TypeScript, React, Next.js
            e PostgreSQL até APIs em <strong className="text-[var(--text)]">Python/Django REST</strong>, apps{' '}
            <strong className="text-[var(--text)]">Flutter</strong> e soluções com{' '}
            <strong className="text-[var(--text)]">Inteligência Artificial (Google Gemini)</strong>.
          </p>
          <p>
            Somado à prática industrial como Jovem Aprendiz na TAF Indústria de Plásticos e à pesquisa acadêmica com{' '}
            <strong className="text-[var(--text)]">revisão sistemática de 50 artigos em LaTeX e BPMN</strong>, uno
            visão de processos, organização e código limpo para entregar produtos escaláveis.
          </p>
        </div>
      </section>

      {/* Pilares de Foco */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-[var(--text)]">Em Foco Agora</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {FOCUS_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <TiltCard key={pillar.titulo} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text)]">{pillar.titulo}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{pillar.descricao}</p>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* Matriz de Habilidades */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-2xl font-bold text-[var(--text)]">Stack & Habilidades</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILLS.map((group, idx) => (
            <motion.div
              key={group.titulo}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="surface-card rounded-2xl p-6"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-2)]">
                {group.subtitulo}
              </span>
              <h3 className="mt-0.5 text-lg font-bold text-[var(--text)]">{group.titulo}</h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{group.descricao}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.tecnologias.map((t) => (
                  <span
                    key={t.nome}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      t.core
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[color-mix(in_srgb,var(--accent)_30%,transparent)]'
                        : 'border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--muted)]'
                    }`}
                  >
                    {t.nome}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
