import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../lib/motion';

type SectionHeadingProps = {
  eyebrow: string;
  index?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <motion.div
        variants={fadeUp}
        className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        {index ? (
          <span className="inline-flex items-center justify-center rounded-sm border border-line bg-[#191B1A] px-1.5 py-0.5 font-mono text-[0.65rem] font-medium tracking-[0.14em] text-[#C7F36B]">
            {index}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden />
        )}
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </p>
      </motion.div>

      <motion.h2
        variants={fadeUp}
        className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-ink"
      >
        {title}
      </motion.h2>

      {description ? (
        <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
