import { AnimatePresence, motion } from 'framer-motion';

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed right-6 bottom-6 z-50 border border-[var(--accent)] bg-[var(--surface)] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[var(--text)] shadow-xl"
          role="status"
        >
          <span className="mr-2 text-[var(--accent)]">[OK]</span>
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
