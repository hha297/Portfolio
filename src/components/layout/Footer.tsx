import { navigation } from '../../data/education';
import { profile } from '../../data/profile';
import { socials } from '../../data/socials';
import { SocialIcon } from '../ui/SocialIcon';

type FooterProps = {
  theme?: 'light' | 'dark';
};

export function Footer({ theme = 'light' }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="section-pad border-t border-line pt-10 pb-28 md:py-10">
      <div className="container-shell flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <a href="#hero" aria-label={profile.wordmark} className="inline-flex items-center">
            <img
              src={theme === 'dark' ? profile.logo : profile.logoLight}
              alt=""
              className="h-9 w-auto object-contain sm:h-10"
              width={40}
              height={40}
            />
          </a>
          <div>
            <p className="text-sm font-medium text-ink">{profile.fullName}</p>
            <p className="font-mono text-[0.68rem] text-muted">
              © {year} · {profile.location}
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.id === 'email' ? undefined : '_blank'}
              rel={item.id === 'email' ? undefined : 'noreferrer'}
              aria-label={item.label}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-muted transition hover:border-ink hover:text-ink"
            >
              <SocialIcon id={item.id} size={14} />
              <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.12em] sm:inline">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
