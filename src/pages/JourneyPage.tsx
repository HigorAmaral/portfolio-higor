import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { getAchievements, getFaqs, getTimeline } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function JourneyPage() {
  const { lang } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const timeline = getTimeline(lang);
  const achievements = getAchievements(lang);
  const faqs = getFaqs(lang);

  return (
    <div className="space-y-16 pt-6">
      <div className="border-b border-[var(--line)] pb-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? '04 / CHRONOLOGICAL LEDGER' : '04 / LEDGER CRONOLÓGICO'}
        </span>
        <h1 className="font-editorial mt-2 text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          {lang === 'en' ? 'Journey & Education' : 'Trajetória & Formação'}
        </h1>
      </div>

      {/* Timeline */}
      <section ref={timelineRef} className="relative pl-6">
        <div className="absolute top-0 bottom-0 left-0 w-px bg-[var(--line)]" />
        <motion.div
          style={{ scaleY }}
          className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-[var(--accent)]"
        />

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {timeline.map((item) => (
            <div key={item.titulo} className="grid gap-3 py-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {item.periodo}
                </span>
                <p className="mt-1 font-mono-tech text-[11px] text-[var(--muted)]">{item.organizacao}</p>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-editorial text-xl font-bold text-[var(--text)]">{item.titulo}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conquistas */}
      <section className="space-y-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? 'ACHIEVEMENTS & RECOGNITION' : 'CONQUISTAS & RECONHECIMENTOS'}
        </span>
        <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
          {achievements.map((ach) => (
            <div key={ach.titulo} className="flex flex-col justify-between gap-4 bg-[var(--bg)] p-6">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent-2)]">
                  {ach.badge}
                </span>
                <h3 className="font-editorial mt-2 text-xl font-bold text-[var(--text)]">{ach.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{ach.descricao}</p>
              </div>
              {ach.linkUrl && (
                <a
                  href={ach.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
                >
                  {ach.linkLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent)]">
          {lang === 'en' ? 'FREQUENTLY ASKED QUESTIONS' : 'PERGUNTAS FREQUENTES'}
        </span>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.pergunta}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[var(--text)]"
                >
                  <span>{faq.pergunta}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                  )}
                </button>
                {isOpen && <p className="pb-5 text-sm leading-relaxed text-[var(--muted)]">{faq.resposta}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
