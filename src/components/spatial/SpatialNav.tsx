import { Download, Layers, AlignLeft, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { profile } from '../../data/profile';
import { cn } from '../../lib/cn';

export type ViewMode = 'spatial' | 'minimal';

export const CHAPTERS = [
  { id: 'hero', code: '00', label: 'Home' },
  { id: 'about', code: '01', label: 'About' },
  { id: 'experience', code: '02', label: 'Experience' },
  { id: 'projects', code: '03', label: 'Projects' },
  { id: 'skills', code: '04', label: 'Skills' },
  { id: 'contact', code: '05', label: 'Contact' },
] as const;

type SpatialNavProps = {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  activeChapter: string;
  scrollProgress: number;
};

export function SpatialNav({
  mode,
  onModeChange,
  theme,
  onThemeToggle,
  activeChapter,
  scrollProgress,
}: SpatialNavProps) {
  const zDepth = (7.5 - scrollProgress * 28.5).toFixed(1);

  return (
    <>
      {/* Top Floating Architectural Bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-xl">
        <div className="section-pad">
          <div className="container-shell flex h-16 items-center justify-between gap-4">
            <a
              href="#hero"
              aria-label={profile.wordmark}
              className="inline-flex items-center gap-2.5"
            >
              <img
                src={profile.logo}
                alt=""
                className="h-8 w-auto object-contain sm:h-9"
                width={36}
                height={36}
              />
              <span className="font-display text-sm font-semibold tracking-tight text-ink">
                {profile.wordmark}
              </span>
              <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted md:inline">
                / Helsinki
              </span>
            </a>

            {/* Mode Switcher: Spatial 3D vs Minimal Editorial (pure horizontal slide, immune to scroll) */}
            <div
              role="group"
              aria-label="Experience mode"
              className="relative grid grid-cols-2 items-center rounded-full border border-line bg-surface p-1"
            >
              <span
                aria-hidden
                className={cn(
                  'pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  mode === 'minimal' ? 'translate-x-full' : 'translate-x-0',
                )}
              />
              <button
                type="button"
                onClick={() => onModeChange('spatial')}
                aria-pressed={mode === 'spatial'}
                className={cn(
                  'relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-colors duration-300 sm:px-3.5',
                  mode === 'spatial'
                    ? 'font-semibold text-[#191B1A]'
                    : 'text-muted hover:text-ink',
                )}
              >
                <Layers size={12} />
                <span>Spatial 3D</span>
              </button>
              <button
                type="button"
                onClick={() => onModeChange('minimal')}
                aria-pressed={mode === 'minimal'}
                className={cn(
                  'relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-colors duration-300 sm:px-3.5',
                  mode === 'minimal'
                    ? 'font-semibold text-[#191B1A]'
                    : 'text-muted hover:text-ink',
                )}
              >
                <AlignLeft size={12} />
                <span>Minimal</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onThemeToggle}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-ink"
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <a
                href={profile.resume}
                download="Ha-Dang-Resume.pdf"
                className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink transition hover:border-ink sm:inline-flex"
              >
                <Download size={12} />
                <span>Resume</span>
              </a>
              <a
                href="#contact"
                className="hidden items-center gap-1.5 rounded-full border border-ink/15 bg-accent px-3.5 py-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#191B1A] transition hover:-translate-y-0.5 sm:inline-flex"
              >
                <span>Contact</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Spatial Chapter Scrubber Rail (Desktop right dock in Spatial mode) */}
      {mode === 'spatial' ? (
        <aside
          aria-label="Spatial chapter navigation"
          className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex xl:flex-col xl:items-end xl:gap-3"
        >
          <div className="rounded-2xl border border-line/90 bg-bg/85 p-3 backdrop-blur-md shadow-sm">
            <p className="mb-2 border-b border-line pb-2 text-right font-mono text-[0.6rem] uppercase tracking-[0.16em] text-cobalt">
              Z: {zDepth}m
            </p>
            <nav className="flex flex-col gap-1">
              {CHAPTERS.map((ch) => {
                const active = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className={cn(
                      'group flex items-center justify-end gap-2 rounded-lg px-2 py-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition-colors',
                      active
                        ? 'border border-line bg-[#191B1A] text-[#C7F36B]'
                        : 'text-muted hover:bg-surface hover:text-ink',
                    )}
                  >
                    <span>{ch.label}</span>
                    <span className={cn('text-[0.58rem]', active ? 'text-[#C7F36B]' : 'text-secondary')}>
                      {ch.code}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>
        </aside>
      ) : null}
    </>
  );
}
