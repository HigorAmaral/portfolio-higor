import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Download, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { TRANSITION_OPTIONS, useTransitionPreset, type TransitionPreset } from '../context/TransitionContext';

const NAV_ITEMS = [
  { to: '/', label: 'Início' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/sobre', label: 'Sobre & Skills' },
  { to: '/trajetoria', label: 'Trajetória' },
  { to: '/recados', label: 'Mural & API' },
  { to: '/contato', label: 'Contato' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { preset, setPreset } = useTransitionPreset();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:px-4">
        <Link to="/" className="flex items-center gap-2.5 pl-1 text-left">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-white shadow-md">
            <Code2 className="h-4 w-4" />
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)] bg-emerald-400" />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-tight text-[var(--text)]">
              higor<span className="gradient-text">.fritz</span>
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--muted)] sm:block">Full-Stack · IA</span>
          </span>
        </Link>

        {/* Navegação Desktop com layoutId pill animado */}
        <nav className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] p-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Seletor de estilo de transição */}
          <label className="hidden items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] md:inline-flex">
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            <select
              aria-label="Estilo de transição entre páginas"
              value={preset}
              onChange={(e) => setPreset(e.target.value as TransitionPreset)}
              className="cursor-pointer bg-transparent text-[var(--text)] outline-none"
            >
              {TRANSITION_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-[var(--surface)] text-[var(--text)]">
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <a
            href={PROFILE.curriculoUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Higor-do-Amaral-Fritz.pdf"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-white sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-3xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--surface-elevated)] text-[var(--text)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
              <select
                aria-label="Estilo de transição"
                value={preset}
                onChange={(e) => setPreset(e.target.value as TransitionPreset)}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs text-[var(--text)]"
              >
                {TRANSITION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    Transição: {opt.label}
                  </option>
                ))}
              </select>
              <a
                href={PROFILE.curriculoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Baixar CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
