import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import type { Theme } from '../hooks/useTheme';
import { ResumeLink } from './Resume';

const sectionIds = navLinks.map((l) => l.id);

export function Navbar({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--nav)] backdrop-blur-xl backdrop-saturate-150">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-lg focus:bg-elev focus:px-4 focus:py-2">
        Skip to content
      </a>
      <nav className="mx-auto flex h-12 max-w-[1080px] items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <a href="#top" className="text-[15px] font-semibold tracking-tight">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`text-xs transition-colors ${active === l.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:text-fg"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <ThemeIcon size={15} />
          </button>
          <ResumeLink className="hidden rounded-full bg-accent px-3 py-1 text-xs text-white transition-colors hover:bg-[var(--accent-hover)] sm:inline-flex">
            Resume
          </ResumeLink>
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-full text-muted hover:text-fg md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="px-8 pt-4 pb-8">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-2.5 text-2xl font-semibold tracking-tight">
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-4">
                <ResumeLink className="btn-primary" onClick={() => setOpen(false)}>
                  Download Resume
                </ResumeLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
