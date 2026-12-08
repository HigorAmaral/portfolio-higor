import { motion, type Variants } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useTransitionPreset, type TransitionPreset } from '../context/TransitionContext';
import type { ReactNode } from 'react';

const ROUTE_PRESETS: Record<string, Exclude<TransitionPreset, 'auto'>> = {
  '/': 'zoomBlur',
  '/projetos': 'slide3d',
  '/sobre': 'iris',
  '/trajetoria': 'curtain',
  '/recados': 'slide3d',
  '/contato': 'diagonal',
};

const PAGE_VARIANTS: Record<Exclude<TransitionPreset, 'auto'>, Variants> = {
  zoomBlur: {
    initial: { opacity: 0, scale: 0.94, filter: 'blur(10px)', y: 14 },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      scale: 1.03,
      filter: 'blur(8px)',
      y: -10,
      transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
    },
  },
  slide3d: {
    initial: { opacity: 0, x: 56, rotateY: -6, scale: 0.97 },
    animate: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      x: -56,
      rotateY: 6,
      scale: 0.97,
      transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
    },
  },
  iris: {
    initial: { opacity: 0, clipPath: 'circle(8% at 50% 24%)', scale: 0.98 },
    animate: {
      opacity: 1,
      clipPath: 'circle(150% at 50% 24%)',
      scale: 1,
      transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      clipPath: 'circle(12% at 50% 24%)',
      scale: 0.98,
      transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
    },
  },
  curtain: {
    initial: { opacity: 0, y: 36, clipPath: 'inset(0 0 28% 0 round 20px)' },
    animate: {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0 0 0% 0 round 0px)',
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      y: -24,
      clipPath: 'inset(18% 0 0 0 round 16px)',
      transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
    },
  },
  diagonal: {
    initial: {
      opacity: 0,
      clipPath: 'polygon(0 0, 18% 0, 0 18%, 0 0)',
      scale: 0.96,
    },
    animate: {
      opacity: 1,
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      scale: 1,
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      y: 16,
      scale: 0.98,
      transition: { duration: 0.25 },
    },
  },
};

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { preset } = useTransitionPreset();

  const activeMode: Exclude<TransitionPreset, 'auto'> =
    preset === 'auto' ? ROUTE_PRESETS[pathname] ?? 'zoomBlur' : preset;

  return (
    <div className="relative" style={{ perspective: '1200px' }}>
      {/* Cortina decorativa sutil durante troca de rota */}
      <motion.div
        key={`curtain-${pathname}-${activeMode}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-transparent"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 0.55, times: [0, 0.65, 1], ease: 'easeOut' }}
      />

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
