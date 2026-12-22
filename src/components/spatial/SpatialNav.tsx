import { AnimatePresence, motion } from 'framer-motion';
import {
  AlignLeft,
  Briefcase,
  Download,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { profile } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

export type ViewMode = 'spatial' | 'minimal';

export const CHAPTERS = [
  { id: 'hero', code: '00', label: 'Home', icon: Home },
  { id: 'about', code: '01', label: 'About', icon: User },
  { id: 'experience', code: '02', label: 'Experience', icon: Briefcase },
  { id: 'projects', code: '03', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', code: '04', label: 'Skills', icon: Sparkles },
  { id: 'contact', code: '05', label: 'Contact', icon: Mail },
] as const;

type SpatialNavProps = {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  activeChapter: string;
  scrollProgress: number;
};

const BUBBLE_SPRING =
  'transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none';

export function SpatialNav({
  mode,
  onModeChange,
  theme,
  onThemeToggle,
  activeChapter,
  scrollProgress,
}: SpatialNavProps) {
  const [utilityOpen, setUtilityOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const zDepth = (7.5 - scrollProgress * 28.5).toFixed(1);

  const mobileCoreSections = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'skills', label: 'Skills', icon: Sparkles },
    { id: 'contact', label: 'Contact', icon: Mail },
  ] as const;

  return (
    <>
      {/* Desktop (>= 768px): Floating Vertical Left Bubble Dock */}
      <aside
        aria-label="Primary floating navigation"
        className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 md:flex md:flex-col md:items-center md:gap-3"
      >
        <div className="flex flex-col items-center gap-2 rounded-[2rem] border border-line/90 bg-bg/82 p-2 backdrop-blur-xl shadow-[0_20px_55px_rgba(25,27,26,0.12)]">
          {/* Brand Logo Bubble */}
          <a
            href="#hero"
            aria-label={profile.wordmark}
            className={cn(
              'group relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface hover:scale-110 hover:border-ink',
              BUBBLE_SPRING,
            )}
          >
            <img
              src={theme === 'dark' ? profile.logo : profile.logoLight}
              alt=""
              className="h-6 w-6 object-contain"
              width={24}
              height={24}
            />
            <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
              {profile.wordmark} · Helsinki
            </span>
          </a>

          <div className="h-px w-6 bg-line" aria-hidden />

          {/* Vertical Mode Switcher Bubbles (Spatial 3D vs Minimal) */}
          <div
            role="group"
            aria-label="Experience mode"
            className="relative grid grid-rows-2 gap-1 rounded-full border border-line bg-surface p-1"
          >
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-x-1 top-1 h-[calc((100%-0.5rem)/2)] rounded-full bg-accent shadow-[0_4px_16px_rgba(199,243,107,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                mode === 'minimal' ? 'translate-y-full' : 'translate-y-0',
              )}
            />
            <button
              type="button"
              onClick={() => onModeChange('spatial')}
              aria-pressed={mode === 'spatial'}
              aria-label="Spatial 3D mode"
              className={cn(
                'group relative z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors',
                mode === 'spatial' ? 'text-[#191B1A]' : 'text-muted hover:text-ink',
              )}
            >
              <Layers size={15} />
              <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
                3D Spatial
              </span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('minimal')}
              aria-pressed={mode === 'minimal'}
              aria-label="Minimal mode"
              className={cn(
                'group relative z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors',
                mode === 'minimal' ? 'text-[#191B1A]' : 'text-muted hover:text-ink',
              )}
            >
              <AlignLeft size={15} />
              <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
                Minimal
              </span>
            </button>
          </div>

          <div className="h-px w-6 bg-line" aria-hidden />

          {/* Chapter Navigation Bubbles */}
          <nav aria-label="Section navigation" className="flex flex-col items-center gap-1.5">
                {CHAPTERS.map((ch) => {
                  const Icon = ch.icon;
                  const active = activeChapter === ch.id;
                  return (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      aria-label={`${ch.code} ${ch.label}`}
                      className={cn(
                        'group relative flex h-9 w-9 items-center justify-center rounded-full border',
                        BUBBLE_SPRING,
                        active
                          ? 'scale-105 border-ink/15 bg-accent text-[#191B1A] shadow-[0_6px_20px_rgba(199,243,107,0.45)]'
                          : 'border-transparent bg-surface/80 text-muted hover:scale-110 hover:border-line hover:bg-surface hover:text-ink',
                      )}
                    >
                      <Icon size={15} />
                      <span className="pointer-events-none absolute left-full ml-3 flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
                        <span className="text-cobalt">{ch.code}</span>
                        <span>{ch.label}</span>
                      </span>
                    </a>
                  );
                })}
              </nav>

          <div className="h-px w-6 bg-line" aria-hidden />

          {/* Utility Bubbles: Theme & Resume */}
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={cn(
              'group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink hover:scale-110 hover:border-ink',
              BUBBLE_SPRING,
            )}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </span>
          </button>

          <a
            href={profile.resume}
            download="Ha-Dang-Resume.pdf"
            aria-label={profile.resumeLabel}
            className={cn(
              'group relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:scale-110 hover:border-ink',
              BUBBLE_SPRING,
            )}
          >
            <Download size={15} />
            <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-line bg-bg/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink opacity-0 shadow-md backdrop-blur-md transition-all duration-200 -translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100">
              Download resume
            </span>
          </a>
        </div>

        <div
          aria-hidden={mode !== 'spatial'}
          className={cn(
            'flex h-6 w-16 items-center justify-center rounded-full border border-line/80 bg-bg/80 font-mono text-[0.58rem] tabular-nums uppercase tracking-[0.12em] text-cobalt backdrop-blur-md transition-opacity duration-200',
            mode === 'spatial' ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          Z:{zDepth}m
        </div>
      </aside>

      {/* Mobile (< 768px): Split Dock Floating Layout */}
      <div className="fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-50 flex flex-col items-center px-4 md:hidden">
        <AnimatePresence>
          {utilityOpen ? (
            <>
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                onClick={() => setUtilityOpen(false)}
                className="fixed inset-0 -z-10 bg-black/35 backdrop-blur-[2px]"
              />
              <motion.div
                role="dialog"
                aria-label="Navigation controls"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 360, damping: 28 }
                }
                className="mb-3 w-full max-w-[320px] rounded-3xl border border-white/10 bg-[rgba(18,18,20,0.88)] p-4 text-white backdrop-blur-xl shadow-2xl"
              >
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/60">
                    Controls
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[0.6rem] tabular-nums uppercase tracking-[0.12em] text-[#c7f367]">
                    {mode === 'spatial' ? `Z:${zDepth}M` : 'MINIMAL'}
                  </span>
                </div>

                {/* View Mode Toggle (2 modes) */}
                <div className="mb-3 grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                  <button
                    type="button"
                    onClick={() => onModeChange('spatial')}
                    className={cn(
                      'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition',
                      mode === 'spatial'
                        ? 'bg-[#c7f367] font-semibold text-[#191B1A]'
                        : 'text-white/70 hover:text-white',
                    )}
                  >
                    <Layers size={12} />
                    <span>3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onModeChange('minimal')}
                    className={cn(
                      'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition',
                      mode === 'minimal'
                        ? 'bg-[#c7f367] font-semibold text-[#191B1A]'
                        : 'text-white/70 hover:text-white',
                    )}
                  >
                    <AlignLeft size={12} />
                    <span>Minimal</span>
                  </button>
                </div>

                {/* Theme & Resume Row */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onThemeToggle}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
                  >
                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                    <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                  </button>
                  <a
                    href={profile.resume}
                    download="Ha-Dang-Resume.pdf"
                    onClick={() => setUtilityOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
                  >
                    <Download size={14} />
                    <span>Resume</span>
                  </a>
                </div>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>

        {/* Split Dock Row: Main Nav Pill + Separate Utility Trigger */}
        <div className="flex items-center gap-2">
          <nav
            aria-label="Mobile sections"
            className="flex h-14 items-center gap-0.5 rounded-full border border-white/[0.08] bg-[rgba(18,18,20,0.75)] px-1.5 backdrop-blur-[16px] shadow-xl"
          >
            {mobileCoreSections.map((sec) => {
              const Icon = sec.icon;
              const active = activeChapter === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  aria-label={sec.label}
                  onClick={() => setUtilityOpen(false)}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 active:scale-95',
                    active
                      ? 'bg-[#c7f367] text-[#191B1A] shadow-sm'
                      : 'text-white/70 hover:text-white',
                  )}
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setUtilityOpen((v) => !v)}
            aria-expanded={utilityOpen}
            aria-label="Toggle utilities menu"
            className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#c7f367] text-[#191B1A] shadow-[0_0_20px_rgba(199,243,103,0.25)] transition-transform duration-200 active:scale-95"
          >
            {utilityOpen ? <X size={20} /> : <SlidersHorizontal size={20} />}
          </button>
        </div>
      </div>
    </>
  );
}
