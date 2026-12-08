import { motion, type Variants } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';

type TransitionMode = 'zoomBlur' | 'slide3d' | 'iris' | 'curtain' | 'diagonal';

const ROUTE_PRESETS: Record<string, TransitionMode> = {
  '/': 'zoomBlur',
  '/projetos': 'slide3d',
  '/sobre': 'iris',
  '/trajetoria': 'curtain',
  '/recados': 'slide3d',
  '/contato': 'diagonal',
};

const ROUTE_LABELS_PT: Record<string, string> = {
  '/': '01 · INÍCIO',
  '/projetos': '02 · PROJETOS',
  '/sobre': '03 · SOBRE & STACK',
  '/trajetoria': '04 · TRAJETÓRIA',
  '/recados': '05 · MURAL & API',
  '/contato': '06 · CONTATO',
};

const ROUTE_LABELS_EN: Record<string, string> = {
  '/': '01 · HOME',
  '/projetos': '02 · PROJECTS',
  '/sobre': '03 · ABOUT & STACK',
  '/trajetoria': '04 · JOURNEY',
  '/recados': '05 · GUESTBOOK & API',
  '/contato': '06 · CONTACT',
};

const EASE_STUDIO: [number, number, number, number] = [0.76, 0, 0.24, 1];

const PAGE_VARIANTS: Record<TransitionMode, Variants> = {
  zoomBlur: {
    initial: { opacity: 0, scale: 0.97, filter: 'blur(8px)', y: 10 },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.44, ease: EASE_STUDIO },
    },
    exit: {
      opacity: 0,
      scale: 1.02,
      filter: 'blur(6px)',
      y: -8,
      transition: { duration: 0.22, ease: EASE_STUDIO },
    },
  },
  slide3d: {
    initial: { opacity: 0, x: 48, rotateY: -4, scale: 0.98 },
    animate: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.44, ease: EASE_STUDIO },
    },
    exit: {
      opacity: 0,
      x: -48,
      rotateY: 4,
      scale: 0.98,
      transition: { duration: 0.22, ease: EASE_STUDIO },
    },
  },
  iris: {
    initial: { opacity: 0, clipPath: 'circle(8% at 50% 24%)', scale: 0.98 },
    animate: {
      opacity: 1,
      clipPath: 'circle(150% at 50% 24%)',
      scale: 1,
      transition: { duration: 0.52, ease: EASE_STUDIO },
    },
    exit: {
      opacity: 0,
      clipPath: 'circle(12% at 50% 24%)',
      scale: 0.98,
      transition: { duration: 0.24, ease: EASE_STUDIO },
    },
  },
  curtain: {
    initial: { opacity: 0, y: 24, clipPath: 'inset(0 0 22% 0)' },
    animate: {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0 0 0% 0)',
      transition: { duration: 0.46, ease: EASE_STUDIO },
    },
    exit: {
      opacity: 0,
      y: -16,
      clipPath: 'inset(14% 0 0 0)',
      transition: { duration: 0.22, ease: EASE_STUDIO },
    },
  },
  diagonal: {
    initial: {
      opacity: 0,
      clipPath: 'polygon(0 0, 16% 0, 0 16%, 0 0)',
      scale: 0.97,
    },
    animate: {
      opacity: 1,
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      scale: 1,
      transition: { duration: 0.48, ease: EASE_STUDIO },
    },
    exit: {
      opacity: 0,
      y: 12,
      scale: 0.98,
      transition: { duration: 0.2 },
    },
  },
};

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const activeMode = ROUTE_PRESETS[pathname] ?? 'zoomBlur';
  const labels = lang === 'en' ? ROUTE_LABELS_EN : ROUTE_LABELS_PT;
  const routeLabel = labels[pathname] ?? (lang === 'en' ? 'PORTFOLIO' : 'PORTFÓLIO');

  return (
    <div className="relative" style={{ perspective: '1200px' }}>
      <motion.div
        key={`curtain-wipe-${pathname}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center border-b border-[var(--accent)] bg-[var(--surface-elevated)]"
        initial={{ y: '0%' }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.46, ease: EASE_STUDIO }}
      >
        <span className="font-mono-tech text-xs font-semibold tracking-[0.3em] text-[var(--accent)]">
          {routeLabel}
        </span>
      </motion.div>

      <motion.div
        variants={PAGE_VARIANTS[activeMode]}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
