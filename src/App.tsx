import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { MinimalView } from './components/spatial/MinimalView';
import { SpatialNav, type ViewMode } from './components/spatial/SpatialNav';
import { SpatialView } from './components/spatial/SpatialView';
import { useActiveSection } from './hooks/useActiveSection';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { pauseAllAudioPlayers } from './lib/audioPlayback';

const SpatialStage3D = lazy(() =>
  import('./components/spatial/SpatialStage3D').then((m) => ({ default: m.SpatialStage3D })),
);

const InteractiveRoomView = lazy(() =>
  import('./components/room/InteractiveRoomView').then((m) => ({
    default: m.InteractiveRoomView,
  })),
);

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [mode, setMode] = useState<ViewMode>('spatial');
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeChapter = useActiveSection(mode);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleModeChange = useCallback((next: ViewMode) => {
    pauseAllAudioPlayers();
    setMode(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleThemeToggle = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-ink transition-colors duration-300">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#191B1A]"
      >
        Skip to content
      </a>

      <Suspense fallback={<div aria-hidden className="fixed inset-0 z-0 bg-bg editorial-grid" />}>
        <SpatialStage3D
          scrollProgress={scrollProgress}
          theme={theme}
          paused={mode !== 'spatial'}
        />
      </Suspense>

      {mode !== 'room' && (
        <SpatialNav
          mode={mode}
          onModeChange={handleModeChange}
          theme={theme}
          onThemeToggle={handleThemeToggle}
          activeChapter={activeChapter}
          scrollProgress={scrollProgress}
        />
      )}

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
            className="relative w-full"
          >
            {mode === 'spatial' ? (
              <SpatialView onScrollProgress={setScrollProgress} />
            ) : mode === 'minimal' ? (
              <MinimalView />
            ) : (
              <Suspense
                fallback={
                  <div className="flex h-[100dvh] w-full items-center justify-center bg-[#100e1c] font-mono text-xs uppercase tracking-[0.2em] text-[#c7f36b]">
                    Loading Ha&apos;s Room...
                  </div>
                }
              >
                <InteractiveRoomView
                  mode={mode}
                  onModeChange={handleModeChange}
                  active={mode === 'room'}
                />
              </Suspense>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {mode !== 'room' && (
        <div className="relative z-10 bg-bg">
          <Footer theme={theme} />
        </div>
      )}
    </div>
  );
}
