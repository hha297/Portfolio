import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { education, languages } from '../../data/education';
import { experience } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skills } from '../../data/skills';
import { socials } from '../../data/socials';

export function MinimalView() {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const externalSocials = socials.filter((s) => s.id !== 'email');

  return (
    <div className="relative z-10 bg-bg pt-10 pb-24 md:pt-14 lg:pb-20">
      <div className="section-pad">
        <div className="container-shell space-y-10 md:space-y-12">
          {/* Header — Pure typography + clean inline links */}
          <section id="hero" className="border-b border-line pb-9">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
              <span>{profile.location}</span>
              <span>{profile.availability}</span>
            </div>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-display text-[clamp(2.4rem,4.8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
                  {profile.fullName}
                </h1>
                <p className="mt-2 font-serif text-2xl italic text-cobalt sm:text-[1.75rem]">
                  {profile.title} · {profile.subtitle}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {profile.summary}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 lg:items-end">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex items-center gap-1 border-b border-ink pb-0.5 transition hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
                  >
                    <span>{profile.email}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <a
                    href={profile.resume}
                    download="Ha-Dang-Resume.pdf"
                    className="group inline-flex items-center gap-1 border-b border-line pb-0.5 text-muted transition hover:-translate-y-0.5 hover:border-ink hover:text-ink"
                  >
                    <span>{profile.resumeLabel}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted">
                  {externalSocials.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 transition hover:-translate-y-0.5 hover:text-ink"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <nav
              aria-label="Section index"
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted"
            >
              {[
                { id: 'about', code: '01', label: 'About' },
                { id: 'experience', code: '02', label: 'Experience' },
                { id: 'projects', code: '03', label: 'Projects' },
                { id: 'skills', code: '04', label: 'Skills' },
                { id: 'education', code: '05', label: 'Education' },
                { id: 'contact', code: '06', label: 'Contact' },
              ].map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-ink"
                >
                  <span className="text-cobalt">{sec.code}</span>
                  <span>{sec.label}</span>
                </a>
              ))}
            </nav>
          </section>

          {/* 01 / About */}
          <section
            id="about"
            className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
          >
            <div className="space-y-3">
              <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
                01 / About
              </h2>
              <div className="space-y-3.5 text-sm leading-relaxed text-muted sm:text-base">
                {profile.about.slice(0, 3).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:pt-7">
              {profile.focus.map((item) => (
                <div key={item.title} className="border-t border-line pt-3">
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.copy}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 02 / Experience */}
          <section id="experience" className="space-y-4 border-b border-line pb-10">
            <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
              02 / Experience
            </h2>

            <div className="divide-y divide-line">
              {experience.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-3 py-5 sm:grid-cols-[17rem_1fr] sm:gap-8"
                >
                  <div>
                    <p className="text-base font-semibold text-ink">{item.company}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted">{item.location}</p>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-cobalt">
                        {item.period}
                      </p>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-muted">
                      {item.highlights.map((h) => (
                        <li key={h}>— {h}</li>
                      ))}
                    </ul>
                    <p className="mt-3 font-mono text-xs text-secondary">
                      {item.stack.join(' · ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 / Selected Work — Pure editorial typography, zero image boxes or social buttons */}
          <section id="projects" className="space-y-4 border-b border-line pb-10">
            <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
              03 / Selected Work
            </h2>

            <div className="divide-y divide-line">
              {projects.map((project) => {
                const isExpanded = Boolean(expandedProjects[project.id]);
                const baseFeatures = project.features.slice(0, 3);
                const extraFeatures = project.features.slice(3);

                return (
                  <article
                    key={project.id}
                    className="grid gap-3 py-5 sm:grid-cols-[17rem_1fr] sm:gap-8"
                  >
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-ink">
                        {project.name}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs">
                        {project.website ? (
                          <a
                            href={project.website.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1 border-b border-ink pb-0.5 text-ink transition hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
                          >
                            <span>
                              {project.website.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            </span>
                            <ArrowUpRight
                              size={12}
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        ) : null}
                        {project.source ? (
                          <a
                            href={project.source.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1 text-muted transition hover:-translate-y-0.5 hover:text-ink"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight
                              size={12}
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="font-serif text-xl italic leading-snug text-ink">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-muted">{project.description}</p>

                      <div>
                        <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                          {baseFeatures.map((f) => (
                            <li key={f}>— {f}</li>
                          ))}
                        </ul>

                        {extraFeatures.length > 0 ? (
                          <div
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                              isExpanded
                                ? 'grid-rows-[1fr] opacity-100'
                                : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-muted">
                                {extraFeatures.map((f) => (
                                  <li key={f}>— {f}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : null}
                      </div>

                      {extraFeatures.length > 0 ? (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedProjects((prev) => ({
                              ...prev,
                              [project.id]: !prev[project.id],
                            }))
                          }
                          className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cobalt transition-colors hover:text-ink"
                        >
                          <span>
                            {isExpanded
                              ? 'Show fewer details'
                              : `Show all ${project.features.length} details`}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      ) : null}

                      <p className="pt-1 font-mono text-xs text-secondary">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 04 / Technical Stack */}
          <section id="skills" className="space-y-4 border-b border-line pb-10">
            <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
              04 / Technical Stack
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <div key={group.id} className="border-t border-line pt-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 05 / Education & Languages */}
          <section id="education" className="grid gap-8 border-b border-line pb-10 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
                05 / Education
              </h2>
              <p className="mt-3 text-lg font-semibold text-ink">{education.school}</p>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <p className="mt-1.5 font-mono text-xs text-ink">
                {education.period} · GPA {education.gpa}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
                06 / Languages
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {languages.map((lang) => (
                  <li key={lang.name} className="flex justify-between gap-2 border-b border-line/60 pb-1.5">
                    <span className="font-medium text-ink">{lang.name}</span>
                    <span className="font-mono text-xs text-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 06 / Contact — Open typographic finale */}
          <section id="contact" className="flex flex-col gap-5 pt-1 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-cobalt sm:text-base">
                07 / Contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Let’s build something{' '}
                <span className="font-serif font-normal italic text-cobalt">meaningful.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-1 border-b border-ink pb-0.5 font-medium text-ink transition hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
              >
                <span>{profile.email}</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={profile.resume}
                download="Ha-Dang-Resume.pdf"
                className="group inline-flex items-center gap-1 text-muted transition hover:-translate-y-0.5 hover:text-ink"
              >
                <span>{profile.resumeLabel}</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              {externalSocials.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs text-muted transition hover:-translate-y-0.5 hover:text-ink"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
