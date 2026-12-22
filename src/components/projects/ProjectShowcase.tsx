import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Expand, ExternalLink, Globe } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useRef, useState } from 'react';
import type { FeaturedProject } from '../../data/projects';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';
import { fadeUp } from '../../lib/motion';
import { TechPill } from '../ui/TechPill';
import { ImageLightbox } from './ImageLightbox';

type ProjectShowcaseProps = {
  project: FeaturedProject;
  reversed?: boolean;
};

export function ProjectShowcase({ project, reversed = false }: ProjectShowcaseProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });
  const transform = useMotionTemplate`perspective(1200px) rotateX(${springX}deg) rotateY(${springY}deg)`;
  const active = project.screenshots[activeShot];

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 5);
    rotateY.set((px - 0.5) * 6);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const showPrevShot = (e: MouseEvent) => {
    e.stopPropagation();
    setActiveShot((current) => (current - 1 + project.screenshots.length) % project.screenshots.length);
  };

  const showNextShot = (e: MouseEvent) => {
    e.stopPropagation();
    setActiveShot((current) => (current + 1) % project.screenshots.length);
  };

  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        'grid items-start gap-10 lg:gap-14',
        reversed ? 'lg:grid-cols-[1.12fr_0.88fr]' : 'lg:grid-cols-[0.88fr_1.12fr]',
      )}
    >
      {/* Editorial Content Column */}
      <div className={cn('order-2', reversed ? 'lg:order-2' : 'lg:order-1')}>
        <div className="flex items-center gap-3 border-b border-line pb-5 sm:gap-3.5">
          {project.logo ? (
            <img
              src={project.logo}
              alt=""
              className="h-9 w-9 shrink-0 rounded-xl border border-line object-cover sm:h-11 sm:w-11 md:h-12 md:w-12"
              loading="lazy"
              width={48}
              height={48}
            />
          ) : (
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-cobalt sm:h-11 sm:w-11 md:h-12 md:w-12">
              <Globe size={20} />
            </span>
          )}
          <h3 className="truncate font-display text-3xl font-semibold leading-none tracking-tight text-ink sm:text-4xl md:text-[2.75rem]">
            {project.name}
          </h3>
        </div>

        <p className="mt-6 max-w-xl font-serif text-2xl italic leading-snug text-ink sm:text-[1.65rem]">
          {project.tagline}
        </p>
        {project.highlight ? (
          <p className="mt-3 inline-flex items-start gap-2 rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[0.66rem] leading-relaxed uppercase tracking-[0.12em] text-cobalt sm:items-center sm:rounded-full sm:py-1 sm:text-[0.68rem]">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent ring-1 ring-ink/30 sm:mt-0"
              aria-hidden
            />
            <span>{project.highlight}</span>
          </p>
        ) : null}
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechPill key={tech} name={tech} size={15} />
          ))}
        </div>

        <ul className="mt-6 space-y-2.5 border-t border-line/80 pt-5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          {project.website ? (
            <a
              href={project.website.href}
              target="_blank"
              rel="noreferrer"
              className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-accent px-4 py-2.5 text-xs font-semibold text-[#191B1A] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(199,243,107,0.35)] sm:col-span-1 sm:px-5 sm:text-sm"
            >
              <ExternalLink size={15} className="shrink-0" />
              {project.website.label}
            </a>
          ) : null}
          {project.source ? (
            <a
              href={project.source.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition hover:-translate-y-0.5 hover:border-ink sm:gap-2 sm:px-4 sm:text-sm"
            >
              <Code2 size={14} className="shrink-0" />
              {project.source.label}
              <ArrowUpRight size={13} className="shrink-0 text-muted" />
            </a>
          ) : null}
          {project.linkedin ? (
            <a
              href={project.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="group/linkedin inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition hover:-translate-y-0.5 hover:border-[#0A66C2] hover:text-[#0A66C2] sm:gap-2 sm:px-4 sm:text-sm"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                width={14}
                height={14}
                className="shrink-0 fill-current text-muted transition group-hover/linkedin:text-[#0A66C2]"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          ) : null}
          {project.facebook ? (
            <a
              href={project.facebook.href}
              target="_blank"
              rel="noreferrer"
              className="group/facebook inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition hover:-translate-y-0.5 hover:border-[#1877F2] hover:text-[#1877F2] sm:gap-2 sm:px-4 sm:text-sm"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                width={14}
                height={14}
                className="shrink-0 fill-current text-muted transition group-hover/facebook:text-[#1877F2]"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </a>
          ) : null}
        </div>
      </div>

      {/* Spatial Media Frame Column */}
      <div
        className={cn(
          'order-1 w-full',
          reversed ? 'lg:order-1' : 'lg:order-2',
        )}
      >
        <motion.div
          ref={cardRef}
          style={{ transform }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="flex w-full flex-col rounded-2xl border border-line bg-surface p-3 shadow-[0_20px_60px_rgba(25,27,26,0.06)] sm:p-4"
        >
          {project.screenshots.length > 0 ? (
            <>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-[#141514]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block h-full w-full cursor-zoom-in p-2 text-left"
                  aria-label={`Expand ${project.name} screenshot`}
                >
                  <img
                    src={active?.src}
                    alt={active?.alt}
                    className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-safe:group-hover:scale-[1.05] motion-reduce:transform-none"
                    loading="lazy"
                  />
                </button>

                <button
                  type="button"
                  onClick={showPrevShot}
                  aria-label={`Previous ${project.name} screenshot`}
                  className="absolute left-2.5 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:scale-105 hover:border-[#C7F36B] hover:text-[#C7F36B]"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={showNextShot}
                  aria-label={`Next ${project.name} screenshot`}
                  className="absolute right-2.5 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:scale-105 hover:border-[#C7F36B] hover:text-[#C7F36B]"
                >
                  <ChevronRight size={18} />
                </button>

                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white opacity-0 transition group-hover:opacity-100">
                  <Expand size={11} />
                  Click to expand
                </span>
              </div>

              <ImageLightbox
                open={lightboxOpen}
                projectName={project.name}
                shots={project.screenshots}
                activeIndex={activeShot}
                onSelect={setActiveShot}
                onClose={() => setLightboxOpen(false)}
              />

              <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.screenshots.map((shot, index) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShot(index)}
                      className={cn(
                        'cursor-pointer rounded-full px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] transition',
                        activeShot === index
                          ? 'border border-line bg-[#191B1A] text-[#C7F36B]'
                          : 'border border-line bg-bg text-muted hover:border-ink/40 hover:text-ink',
                      )}
                      aria-pressed={activeShot === index}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-secondary">
                  {String(activeShot + 1).padStart(2, '0')} / {String(project.screenshots.length).padStart(2, '0')}
                </span>
              </div>
            </>
          ) : (
            <div className="flex min-h-[280px] w-full flex-1 flex-col justify-between rounded-xl border border-line bg-[#141514] p-6 text-[#F1EFE8] sm:min-h-[400px] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7F36B]">
                  {project.number} / Live Platform
                </span>
                <span className="font-mono text-xs text-white/60">Web &amp; Mobile</span>
              </div>

              <div className="my-auto py-8">
                <p className="font-serif text-3xl italic text-white sm:text-4xl">
                  {project.name}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-white/60">
                  {project.website?.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </span>
                {project.website ? (
                  <a
                    href={project.website.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-mono text-xs font-semibold text-[#191B1A] transition hover:-translate-y-0.5"
                  >
                    <ExternalLink size={12} />
                    Open site
                  </a>
                ) : null}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
