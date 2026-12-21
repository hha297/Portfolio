import { motion } from 'framer-motion';
import {
  Blocks,
  Cloud,
  Code2,
  Database,
  Server,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { skills } from '../../data/skills';
import { fadeUp, stagger } from '../../lib/motion';
import { BrandIcon } from '../ui/BrandIcon';
import { SectionHeading } from '../ui/SectionHeading';

const groupIcons: Record<string, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  mobile: Smartphone,
  databases: Database,
  devops: Cloud,
  integrations: Blocks,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-pad relative border-b border-line py-20 md:py-28">
      <div className="container-shell">
        <SectionHeading
          index="04"
          eyebrow="Technical Index"
          title="A practical stack for web, mobile, and product infrastructure."
          description="Organized from the software development CV — the tools I use to design, build, and operate applications."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-3"
        >
          {skills.map((group, index) => {
            const Icon = groupIcons[group.id] ?? Code2;

            return (
              <motion.article
                key={group.id}
                variants={fadeUp}
                className="group flex flex-col justify-between bg-surface p-6 transition-colors hover:bg-bg/50 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg text-cobalt">
                        <Icon size={17} strokeWidth={1.75} />
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {group.label}
                      </h3>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-secondary">
                      0{index + 1} · {String(group.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-ink/85"
                      >
                        <BrandIcon name={item} size={15} />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
