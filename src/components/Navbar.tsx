import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

function getBrazilTime() {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clock, setClock] = useState(getBrazilTime);

  const navItems =
    lang === 'en'
      ? [
          { to: '/', num: '01', label: 'Home' },
          { to: '/projetos', num: '02', label: 'Projects' },
          { to: '/sobre', num: '03', label: 'About' },
          { to: '/trajetoria', num: '04', label: 'Journey' },
          { to: '/recados', num: '05', label: 'Guestbook' },
          { to: '/contato', num: '06', label: 'Contact' },
        ]
      : [
          { to: '/', num: '01', label: 'Início' },
          { to: '/projetos', num: '02', label: 'Projetos' },
          { to: '/sobre', num: '03', label: 'Sobre' },
          { to: '/trajetoria', num: '04', label: 'Trajetória' },
          { to: '/recados', num: '05', label: 'Mural' },
          { to: '/contato', num: '06', label: 'Contato' },
        ];

  useEffect(() => {
    const id = setInterval(() => setClock(getBrazilTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-md">
      <div className="flex h-16 w-full items-stretch justify-between">
        {/* Célula 1: Assinatura Editorial */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 border-r border-[var(--line)] px-4 transition-colors hover:bg-[var(--surface)] sm:px-6 lg:px-8"
        >
          <span className="font-editorial text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">
            higor<span className="font-serif-italic ml-1 font-normal text-[var(--accent)]">fritz.</span>
          </span>
        </Link>

        {/* Célula 2: Navegação com Bloco Invertido Animado */}
        <nav className="hidden flex-1 items-center justify-center gap-1 px-4 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 font-mono-tech text-[11px] font-medium uppercase tracking-widest transition-colors ${
                  isActive ? 'text-[var(--bg)]' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-block"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 bg-[var(--text)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Célula 3: Relógio SC + Idioma + Tema + CV */}
        <div className="flex items-stretch">
          <div className="hidden items-center gap-2 border-l border-[var(--line)] px-4 font-mono-tech text-[11px] tracking-widest text-[var(--muted)] xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>SC · {clock}</span>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            className="flex items-center gap-1.5 border-l border-[var(--line)] px-3 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--text)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)] sm:px-4"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'pt' ? 'EN' : 'PT'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
            className="flex items-center gap-1.5 border-l border-[var(--line)] px-3.5 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[var(--text)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)] sm:px-5"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">
              {theme === 'dark' ? (lang === 'en' ? 'Light' : 'Claro') : lang === 'en' ? 'Dark' : 'Escuro'}
            </span>
          </button>

          <a
            href={PROFILE.curriculoUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Higor-do-Amaral-Fritz.pdf"
            className="hidden items-center gap-1.5 bg-[var(--accent)] px-5 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-white transition hover:brightness-110 sm:inline-flex lg:px-6"
          >
            {lang === 'en' ? 'Resume' : 'CV'}
            <ArrowDownToLine className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="flex items-center gap-2 border-l border-[var(--line)] px-4 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Drawer Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-6 sm:px-8 lg:hidden"
          >
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-3.5 font-editorial text-xl font-bold ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[var(--muted)]">{item.num}</span>
                  </NavLink>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono-tech text-[11px] text-[var(--muted)]">SC · {clock}</span>
              <a
                href={PROFILE.curriculoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2 font-mono-tech text-xs font-semibold uppercase"
              >
                {lang === 'en' ? 'Download Resume ↓' : 'Baixar CV ↓'}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
