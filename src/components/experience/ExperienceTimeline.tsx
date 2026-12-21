import { motion } from 'framer-motion';
import { experience } from '../../data/experience';
import { cn } from '../../lib/cn';
import { fadeUp, stagger } from '../../lib/motion';
import { TechPill } from '../ui/TechPill';

export function ExperienceTimeline() {
  return (
    <motion.ol
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="mt-14 divide-y divide-line border-t border-b border-line"
    >
      {experience.map((item, index) => (
        <motion.li
          key={item.id}
          variants={fadeUp}
          className="grid gap-6 py-8 transition-colors hover:bg-surface/60 md:grid-cols-[18rem_1fr] md:gap-10 md:px-4 md:py-10"
        >
          {/* Left editorial metadata rail — vertically centered with logo */}
          <div className="flex items-center gap-4 self-start">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-surface"
              aria-hidden
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt=""
                  className={cn(
                    'h-full w-full',
                    item.logoFit === 'contain' ? 'object-contain bg-white p-1' : 'object-cover',
                  )}
                  width={48}
                  height={48}
                  loading="lazy"
                />
              ) : (
                <span className="font-mono text-xs font-semibold text-muted">{item.monogram}</span>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-base font-semibold leading-snug text-ink">{item.company}</p>
              <p className="mt-0.5 font-mono text-xs text-muted">{item.location}</p>
            </div>
          </div>

          {/* Right role, period & impact */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {item.role}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                0{index + 1} · {item.period}
              </p>
            </div>

            <ul className="mt-4 space-y-2.5">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <TechPill key={tech} name={tech} />
              ))}
            </div>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
