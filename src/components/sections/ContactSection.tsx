import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { socials } from '../../data/socials';
import { fadeUp, stagger } from '../../lib/motion';
import { MagneticButton } from '../ui/MagneticButton';
import { SocialIcon } from '../ui/SocialIcon';

export function ContactSection() {
  return (
    <section id="contact" className="section-pad relative pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-[#191B1A] px-6 py-10 text-[#F1EFE8] sm:px-10 sm:py-12 md:px-14 md:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-[#191B1A]">
                  07
                </span>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-white/65">
                  Contact
                </p>
              </div>

              <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F1EFE8]">
                Have a product to build or a team to{' '}
                <span className="font-serif font-normal italic text-accent">strengthen?</span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                I’m based in Helsinki and open to software engineering roles where ownership,
                product sense, and engineering quality matter.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <MagneticButton className="w-full sm:w-auto">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-[#191B1A] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(199,243,107,0.28)] sm:w-auto sm:px-6"
                  >
                    <Mail size={16} className="shrink-0" />
                    <span className="truncate">{profile.email}</span>
                    <ArrowUpRight size={16} className="shrink-0" />
                  </a>
                </MagneticButton>
                <a
                  href={profile.resume}
                  download="Ha-Dang-Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-medium text-[#F1EFE8] transition hover:border-accent hover:text-accent sm:w-auto"
                >
                  <Download size={16} />
                  {profile.resumeLabel}
                </a>
              </div>
            </div>

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="divide-y divide-white/10 border-t border-b border-white/10"
            >
              {socials.map((item) => (
                <motion.li key={item.id} variants={fadeUp}>
                  <a
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noreferrer'}
                    className="group flex items-center justify-between py-4 transition hover:pl-1.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-accent">
                        <SocialIcon id={item.id} size={16} />
                      </span>
                      <div>
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/55">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#F1EFE8]">{item.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-white/50 transition group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
