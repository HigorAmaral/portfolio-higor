import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, ChevronDown, ExternalLink, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, FAQS, TIMELINE } from '../data/portfolio';
import { TiltCard } from '../components/TiltCard';

export function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-14 pt-4">
      {/* Timeline */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Experiência & Formação</span>
          <h1 className="mt-1 text-3xl font-bold text-[var(--text)] sm:text-4xl">Trajetória</h1>
        </div>

        <div ref={timelineRef} className="relative pl-8">
          {/* Linha de fundo */}
          <div className="absolute top-2 bottom-2 left-3 w-0.5 bg-[var(--line)]" />
          {/* Linha animada por scroll */}
          <motion.div
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent-2)]"
          />

          <div className="space-y-5">
            {TIMELINE.map((item) => (
              <div key={item.titulo} className="relative">
                <span
                  className={`absolute -left-[25px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] ${
                    item.destaque ? 'bg-[var(--accent-2)] ring-4 ring-[var(--accent-2-soft)]' : 'bg-[var(--accent)]'
                  }`}
                />
                <div className="surface-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-0.5 text-xs font-bold text-[var(--accent)]">
                      {item.periodo}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                      <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                      {item.organizacao}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-bold text-[var(--text)]">{item.titulo}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conquistas */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-2xl font-bold text-[var(--text)]">Conquistas & Reconhecimentos</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ACHIEVEMENTS.map((ach) => (
            <TiltCard key={ach.titulo} className="p-6">
              <span className="inline-block rounded-full bg-[var(--accent-2-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-2)]">
                {ach.badge}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[var(--text)]">{ach.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{ach.descricao}</p>
              {ach.linkUrl && (
                <a
                  href={ach.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {ach.linkLabel}
                </a>
              )}
            </TiltCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[var(--text)]">Perguntas Frequentes</h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.pergunta} className="surface-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--text)] sm:text-base"
                >
                  <span>{faq.pergunta}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${
                      isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--line)] px-5 py-4 text-sm leading-relaxed text-[var(--muted)]">
                    {faq.resposta}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
