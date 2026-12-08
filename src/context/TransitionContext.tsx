import { createContext, useContext, useState, type ReactNode } from 'react';

export type TransitionPreset = 'auto' | 'curtain' | 'slide3d' | 'iris' | 'zoomBlur' | 'diagonal';

interface TransitionContextValue {
  preset: TransitionPreset;
  setPreset: (preset: TransitionPreset) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export const TRANSITION_OPTIONS: { id: TransitionPreset; label: string }[] = [
  { id: 'auto', label: 'Auto por página' },
  { id: 'curtain', label: 'Cortina' },
  { id: 'slide3d', label: 'Slide 3D' },
  { id: 'iris', label: 'Íris Circular' },
  { id: 'zoomBlur', label: 'Zoom Blur' },
  { id: 'diagonal', label: 'Wipe Diagonal' },
];

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<TransitionPreset>('auto');
  return <TransitionContext.Provider value={{ preset, setPreset }}>{children}</TransitionContext.Provider>;
}

export function useTransitionPreset() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('useTransitionPreset must be used inside TransitionProvider');
  return ctx;
}
