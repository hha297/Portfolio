import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigation } from '../../data/education';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';

export function Navbar() {
  const activeId = useActiveSection();
  const [open, setOpen] = useState(false);
  const navItems = navigation.filter((item) => item.id !== 'contact');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/90 bg-bg/85 backdrop-blur-xl">
      <div className="section-pad">
        <div className="container-shell flex h-16 items-center justify-between md:h-[4.25rem]">
          <a
            href="#hero"
            aria-label={profile.wordmark}
            className="inline-flex items-center gap-3 group"
          >
            <img
              src={profile.logo}
              alt=""
              className="h-9 w-auto object-contain sm:h-10"
              width={40}
              height={40}
            />
            <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:inline">
              {profile.wordmark}
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-[0.15em] transition-colors',
                    isActive
                      ? 'bg-ink text-bg'
                      : 'text-muted hover:bg-surface-tint hover:text-ink',
                  )}
                >
                  <span className={cn('text-[0.62rem]', isActive ? 'text-accent' : 'text-secondary')}>
                    0{idx + 1}
                  </span>
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="#contact" variant="accent" className="px-4 py-2 text-xs font-mono uppercase tracking-[0.14em]">
              Contact
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-pad flex flex-col gap-2 py-5" aria-label="Mobile">
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    'flex items-center justify-between rounded-xl border px-4 py-3 text-base font-medium transition',
                    activeId === item.id
                      ? 'border-ink bg-ink text-bg'
                      : 'border-line/70 bg-surface text-ink hover:border-ink/40',
                  )}
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      'font-mono text-xs',
                      activeId === item.id ? 'text-accent' : 'text-muted',
                    )}
                  >
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <Button href="#contact" variant="accent" className="mt-2" onClick={() => setOpen(false)}>
                Contact
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
