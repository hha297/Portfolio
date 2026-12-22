import { useEffect, useState } from 'react';
import { navigation } from '../data/education';

const sectionIds = ['hero', ...navigation.map((item) => item.id)] as const;

export function useActiveSection(mode?: string) {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const update = () => {
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      const atBottom = window.innerHeight + window.scrollY >= docHeight - 120;
      const lastId = sectionIds[sectionIds.length - 1];
      const lastEl = document.getElementById(lastId);
      const lastRect = lastEl?.getBoundingClientRect();
      const lastInView =
        lastRect !== undefined &&
        (lastRect.top <= window.innerHeight * 0.72 ||
          lastRect.bottom <= window.innerHeight + 140);

      if (atBottom || lastInView) {
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const marker = window.innerHeight * 0.3;
      let current: string = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - marker <= 0) {
          current = id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const rafId = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);

    const lastId = sectionIds[sectionIds.length - 1];
    const lastEl = document.getElementById(lastId);
    const observer =
      lastEl && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry?.isIntersecting && entry.intersectionRatio >= 0.2) {
                setActiveId((prev) => (prev === lastId ? prev : lastId));
              }
            },
            { threshold: [0.2, 0.5] },
          )
        : null;

    if (observer && lastEl) {
      observer.observe(lastEl);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [mode]);

  return activeId;
}
