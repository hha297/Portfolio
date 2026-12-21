import { ArrowUpRight, Code2, Download, ExternalLink, Globe, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { education, languages } from '../../data/education';
import { experience } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skills } from '../../data/skills';
import { socials } from '../../data/socials';
import { cn } from '../../lib/cn';
import { BrandIcon } from '../ui/BrandIcon';
import { SocialIcon } from '../ui/SocialIcon';
import { TechPill } from '../ui/TechPill';

export function MinimalView() {
  const [selectedShots, setSelectedShots] = useState<Record<string, number>>({});
  const nonEmailSocials = socials.filter((s) => s.id !== 'email');

  return (
    <div className="relative z-10 bg-bg pt-24 pb-20 md:pt-32">
      <div className="section-pad">
        <div className="container-shell space-y-20">
          {/* Minimal Editorial Header — Name & intro left, contact/socials parallel right */}
          <section id="hero" className="border-b border-line pb-14">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-cobalt" />
                {profile.location}
              </span>
              <span>{profile.availability}</span>
            </div>

            <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
                  {profile.fullName}
                </h1>
                <p className="mt-2 font-serif text-2xl italic text-cobalt sm:text-3xl">
                  {profile.title} · {profile.subtitle}
                </p>
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  {profile.summary}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:items-end lg:pt-2">
                <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#191B1A] transition hover:-translate-y-0.5"
                  >
                    <Mail size={15} />
                    {profile.email}
                  </a>
                  <a
                    href={profile.resume}
                    download="Ha-Dang-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink"
                  >
                    <Download size={15} />
                    {profile.resumeLabel}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  {nonEmailSocials.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-xs text-muted transition hover:border-ink hover:text-ink"
                    >
                      <SocialIcon id={item.id} size={13} />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 01 / About — Concise overview at the top (no Professional/Personal split) */}
          <section id="about" className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                01 / About
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-muted sm:text-[1.05rem]">
                {profile.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {profile.focus.map((item) => (
                <div key={item.title} className="bg-surface p-5">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.copy}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 02 / Experience */}
          <section id="experience" className="space-y-8 border-b border-line pb-14">
            <div className="flex items-baseline justify-between">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                02 / Experience
              </h2>
              <span className="font-mono text-xs text-secondary">{experience.length} roles</span>
            </div>

            <div className="divide-y divide-line">
              {experience.map((item, index) => (
                <article key={item.id} className="grid gap-4 py-7 sm:grid-cols-[18rem_1fr] sm:gap-8">
                  <div className="flex items-center gap-3.5 self-start">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-surface"
                      aria-hidden
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt=""
                          className={cn(
                            'h-full w-full',
                            item.logoFit === 'contain'
                              ? 'object-contain bg-white p-1'
                              : 'object-cover',
                          )}
                          width={44}
                          height={44}
                          loading="lazy"
                        />
                      ) : (
                        <span className="font-mono text-xs font-semibold text-muted">
                          {item.monogram}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-semibold leading-snug text-ink">{item.company}</p>
                      <p className="mt-0.5 text-xs text-muted">{item.location}</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-ink sm:text-xl">{item.role}</h3>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-cobalt">
                        0{index + 1} · {item.period}
                      </p>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {item.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <TechPill key={tech} name={tech} />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 / Selected Work — Large 2-column editorial layout matching container-shell */}
          <section id="projects" className="space-y-12 border-b border-line pb-16">
            <div className="flex items-baseline justify-between">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                03 / Selected Work
              </h2>
              <span className="font-mono text-xs text-secondary">{projects.length} products</span>
            </div>

            <div className="space-y-16">
              {projects.map((project) => {
                const shotIdx = selectedShots[project.id] ?? 0;
                const activeShot = project.screenshots[shotIdx];

                return (
                  <article
                    key={project.id}
                    className="grid gap-8 border-t border-line/70 pt-10 first:border-t-0 first:pt-0 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12"
                  >
                    <div className="flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div>
                          <span className="font-mono text-xs text-cobalt">{project.number} · </span>
                          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                            {project.category}
                          </span>
                          <div className="mt-2 flex items-center gap-2.5">
                            {project.logo ? (
                              <img
                                src={project.logo}
                                alt=""
                                className="h-9 w-9 shrink-0 rounded-xl border border-line object-cover"
                                width={36}
                                height={36}
                                loading="lazy"
                              />
                            ) : (
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-cobalt">
                                <Globe size={17} />
                              </span>
                            )}
                            <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                              {project.name}
                            </h3>
                          </div>
                        </div>

                        <p className="font-serif text-xl italic text-ink sm:text-2xl">
                          {project.tagline}
                        </p>
                        <p className="text-sm leading-relaxed text-muted sm:text-base">
                          {project.description}
                        </p>

                        <ul className="space-y-2 text-sm leading-relaxed text-muted">
                          {project.features.map((f) => (
                            <li key={f}>• {f}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.stack.map((tech) => (
                            <TechPill key={tech} name={tech} size={14} />
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.website ? (
                          <a
                            href={project.website.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-[#191B1A]"
                          >
                            <ExternalLink size={12} />
                            {project.website.label}
                          </a>
                        ) : null}
                        {project.source ? (
                          <a
                            href={project.source.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-ink"
                          >
                            <Code2 size={12} />
                            {project.source.label}
                          </a>
                        ) : null}
                        {project.linkedin ? (
                          <a
                            href={project.linkedin.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-ink"
                          >
                            {project.linkedin.label}
                            <ArrowUpRight size={12} />
                          </a>
                        ) : null}
                        {project.facebook ? (
                          <a
                            href={project.facebook.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-ink"
                          >
                            {project.facebook.label}
                            <ArrowUpRight size={12} />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {project.screenshots.length > 0 ? (
                      <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-3 sm:p-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedShots((prev) => ({
                              ...prev,
                              [project.id]: (shotIdx + 1) % project.screenshots.length,
                            }))
                          }
                          className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-[#141514]"
                          aria-label={`View next ${project.name} screenshot`}
                        >
                          <img
                            src={activeShot?.src}
                            alt={activeShot?.alt}
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-safe:group-hover:scale-[1.05] motion-reduce:transform-none"
                            loading="lazy"
                          />
                        </button>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {project.screenshots.map((shot, idx) => (
                              <button
                                key={shot.src}
                                type="button"
                                onClick={() =>
                                  setSelectedShots((prev) => ({ ...prev, [project.id]: idx }))
                                }
                                className={cn(
                                  'cursor-pointer rounded-full px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em]',
                                  shotIdx === idx
                                    ? 'border border-line bg-[#191B1A] text-[#C7F36B]'
                                    : 'bg-bg text-muted hover:text-ink',
                                )}
                              >
                                {shot.label}
                              </button>
                            ))}
                          </div>
                          <span className="font-mono text-xs text-secondary">
                            {String(shotIdx + 1).padStart(2, '0')} /{' '}
                            {String(project.screenshots.length).padStart(2, '0')}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>

          {/* 04 / Technical Stack */}
          <section id="skills" className="space-y-8 border-b border-line pb-14">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
              04 / Technical Stack
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <div key={group.id} className="space-y-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-ink"
                      >
                        <BrandIcon name={item} size={13} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05 & 06 / Education & Languages */}
          <section id="education" className="grid gap-10 border-b border-line pb-14 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                05 / Education
              </h2>
              <p className="mt-4 text-lg font-semibold text-ink">{education.school}</p>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-2 font-mono text-xs text-ink">
                {education.period} · GPA {education.gpa}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">
                06 / Languages
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {languages.map((lang) => (
                  <li key={lang.name} className="flex justify-between gap-2">
                    <span className="font-medium text-ink">{lang.name}</span>
                    <span className="font-mono text-xs text-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Contact anchor */}
          <section id="contact">
            <div className="rounded-2xl border border-line bg-[#191B1A] p-8 text-[#F1EFE8] sm:p-10 md:p-12">
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl md:text-4xl">
                    Let’s build something meaningful.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                    Based in Helsinki and open to software engineering roles where ownership,
                    product sense, and engineering quality matter.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#191B1A] transition hover:-translate-y-0.5"
                    >
                      <Mail size={15} />
                      {profile.email}
                      <ArrowUpRight size={15} />
                    </a>
                    <a
                      href={profile.resume}
                      download="Ha-Dang-Resume.pdf"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-[#F1EFE8] transition hover:border-accent hover:text-accent"
                    >
                      <Download size={15} />
                      {profile.resumeLabel}
                    </a>
                  </div>
                </div>

                <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                  {socials.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target={item.id === 'email' ? undefined : '_blank'}
                        rel={item.id === 'email' ? undefined : 'noreferrer'}
                        className="group flex items-center justify-between py-3.5 transition hover:pl-1.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-accent">
                            <SocialIcon id={item.id} size={16} />
                          </span>
                          <div>
                            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/55">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-[#F1EFE8]">
                              {item.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={16}
                          className="text-white/50 transition group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
