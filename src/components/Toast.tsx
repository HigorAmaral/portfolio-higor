import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="glass-panel fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text)]"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--accent-2)]" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
