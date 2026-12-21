import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { profile } from '../../data/profile';
import { socials } from '../../data/socials';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';
import { Button } from '../ui/Button';
import { MagneticButton } from '../ui/MagneticButton';
import { SocialIcon } from '../ui/SocialIcon';

gsap.registerPlugin(ScrollTrigger);

type SpatialViewProps = {
  onScrollProgress: (progress: number) => void;
};

export function SpatialView({ onScrollProgress }: SpatialViewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          onScrollProgress(self.progress);
        },
      });

      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>('[data-spatial-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 28, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            },
          );
        });
      }
    }, root);

    return () => ctx.revert();
  }, [onScrollProgress, reducedMotion]);

  return (
    <div ref={rootRef} className="relative z-10">
      {/* Chapter 00: Origin Hero — Left-aligned typography leaving right space for 3D Origin Monolith */}
      <section
        id="hero"
        className="section-pad relative flex min-h-[100svh] items-center pt-24 pb-16 md:pt-28"
      >
        <div className="container-shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl border border-line/90 bg-bg/82 p-6 backdrop-blur-md shadow-[0_24px_70px_rgba(25,27,26,0.06)] sm:p-9 lg:p-11">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink">
                  <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/30" aria-hidden />
                  {profile.availability}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                  <MapPin size={12} className="text-cobalt" />
                  {profile.location}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={profile.avatar}
                  alt={`${profile.name} portrait`}
                  className="h-14 w-14 rounded-2xl border border-line object-cover sm:h-16 sm:w-16"
                  width={64}
                  height={64}
                />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                    {profile.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{profile.subtitle}</p>
                </div>
              </div>

              <h1 className="mt-6 text-balance font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[0.97] tracking-[-0.03em] text-ink">
                {profile.name}{' '}
                <span className="font-serif font-normal italic text-cobalt">designs</span> &amp;
                ships products people{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">actually use.</span>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-accent/85 sm:h-3.5"
                  />
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.summary}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    href="#projects"
                    variant="accent"
                    icon={<ArrowDownRight size={16} />}
                    className="w-full justify-center sm:w-auto"
                  >
                    Explore projects
                  </Button>
                </MagneticButton>
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:gap-3">
                  <Button
                    href="#contact"
                    variant="primary"
                    icon={<ArrowUpRight size={16} />}
                    className="w-full justify-center px-4 sm:w-auto sm:px-5"
                  >
                    Get in touch
                  </Button>
                  <Button
                    href={profile.resume}
                    download="Ha-Dang-Resume.pdf"
                    variant="secondary"
                    icon={<Download size={16} />}
                    className="w-full justify-center px-4 sm:w-auto sm:px-5"
                  >
                    {profile.resumeLabel}
                  </Button>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {socials.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.id === 'email' ? undefined : '_blank'}
                      rel={item.id === 'email' ? undefined : 'noreferrer'}
                      aria-label={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-muted transition hover:border-ink hover:text-ink"
                    >
                      <SocialIcon id={item.id} size={14} />
                      <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em]">
                        {item.label}
                      </span>
                    </a>
                  ))}
                </div>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-secondary">
                  Scroll to traverse 3D space ↓
                </span>
              </div>
            </div>

            {/* Open spatial window on desktop for the 3D Origin Monolith */}
            <div className="hidden h-[420px] items-end justify-end lg:flex">
              <div className="rounded-full border border-line bg-bg/75 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted backdrop-blur-sm">
                Move pointer to orbit · SYS.00
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spatial Chapters floating over the 3D stage */}
      <div data-spatial-reveal className="bg-bg/78 backdrop-blur-md">
        <AboutSection />
      </div>

      <div data-spatial-reveal className="bg-bg/72 backdrop-blur-sm">
        <ExperienceSection />
      </div>

      <div data-spatial-reveal className="bg-bg/80 backdrop-blur-md">
        <ProjectsSection />
      </div>

      <div data-spatial-reveal className="bg-bg/75 backdrop-blur-sm">
        <SkillsSection />
        <EducationSection />
      </div>

      <div data-spatial-reveal className="bg-bg/88 backdrop-blur-md">
        <ContactSection />
      </div>
    </div>
  );
}
