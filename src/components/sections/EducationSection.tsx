import { motion } from 'framer-motion';
import { education, languages } from '../../data/education';
import { fadeUp, stagger } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="section-pad relative py-20 md:py-28">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            index="05"
            eyebrow="Education"
            title="Engineering foundation with a strong academic record."
          />
          <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
                {education.period}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-accent px-3 py-1">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#191B1A]/75">
                  GPA
                </span>
                <span className="font-mono text-xs font-semibold text-[#191B1A]">{education.gpa}</span>
              </div>
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
              {education.school}
            </h3>
            <p className="mt-2 text-base text-muted">{education.degree}</p>
          </motion.article>
        </div>

        <div>
          <SectionHeading
            index="06"
            eyebrow="Languages"
            title="How I communicate across teams and products."
          />
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
          >
            {languages.map((item) => (
              <motion.li
                key={item.name}
                variants={fadeUp}
                className="px-6 py-4 sm:py-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-base font-semibold text-ink">{item.name}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                    {item.level}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
