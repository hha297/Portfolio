import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { profile } from '../../data/profile';
import { pauseAllAudioPlayers } from '../../lib/audioPlayback';
import { fadeUp, stagger } from '../../lib/motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';
import { TrackPlayer } from '../ui/TrackPlayer';

type AboutTab = 'professional' | 'personal';

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'professional', label: 'Professional' },
  { id: 'personal', label: 'Personal' },
];

const MEDIA_ZOOM =
  'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-safe:group-hover:scale-[1.05] motion-reduce:transform-none';

export function AboutSection() {
  const [tab, setTab] = useState<AboutTab>('professional');
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();

  const selectTab = useCallback((next: AboutTab) => {
    setTab(next);
  }, []);

  useEffect(() => {
    if (tab !== 'personal') pauseAllAudioPlayers();
  }, [tab]);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }

    event.preventDefault();
    const last = TABS.length - 1;
    let nextIndex = index;

    if (event.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1;
    if (event.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = last;

    const nextTab = TABS[nextIndex];
    selectTab(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="about" className="section-pad relative border-b border-line py-20 md:py-28">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Two sides of the same builder."
            description={`${profile.fullName} · ${profile.subtitle}`}
          />

          <div
            role="tablist"
            aria-label="About perspectives"
            className="relative inline-flex w-full max-w-xs self-start rounded-full border border-line bg-surface p-1 sm:w-auto lg:self-end"
          >
            {TABS.map((item, index) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative z-10 flex-1 cursor-pointer rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors sm:flex-none sm:px-6 ${
                    selected ? 'text-bg' : 'text-muted hover:text-ink'
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : `${baseId}-tab-indicator`}
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                    />
                  ) : null}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <div className="relative min-h-[26rem]">
            {/* Keep both panels mounted so audio players retain seek position across tab switches. */}
            <div
              role="tabpanel"
              id={`${baseId}-panel-professional`}
              aria-labelledby={`${baseId}-tab-professional`}
              hidden={tab !== 'professional'}
              aria-hidden={tab !== 'professional'}
              inert={tab !== 'professional' ? true : undefined}
              className={
                reducedMotion
                  ? undefined
                  : tab === 'professional'
                    ? 'animate-[fadePanel_0.28s_ease]'
                    : undefined
              }
            >
              <ProfessionalPanel />
            </div>
            <div
              role="tabpanel"
              id={`${baseId}-panel-personal`}
              aria-labelledby={`${baseId}-tab-personal`}
              hidden={tab !== 'personal'}
              aria-hidden={tab !== 'personal'}
              inert={tab !== 'personal' ? true : undefined}
              className={
                reducedMotion
                  ? undefined
                  : tab === 'personal'
                    ? 'animate-[fadePanel_0.28s_ease]'
                    : undefined
              }
            >
              <PersonalPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfessionalPanel() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
    >
      {/* Left column: Editorial Narrative */}
      <div className="space-y-6">
        <motion.div variants={fadeUp} className="border-l-2 border-cobalt pl-5">
          <p className="font-serif text-2xl italic leading-snug text-ink sm:text-3xl">
            {profile.name} — {profile.title}
          </p>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {profile.subtitle}
          </p>
        </motion.div>

        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
          {profile.about.map((paragraph) => (
            <motion.p key={paragraph} variants={fadeUp}>
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div variants={fadeUp} className="pt-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">
            <span className="h-2 w-2 rounded-full bg-accent ring-1 ring-ink/30" aria-hidden />
            Currently {profile.availability.toLowerCase()}.
          </span>
        </motion.div>
      </div>

      {/* Right column: Focus & Pillars */}
      <div className="space-y-10">
        <motion.div variants={fadeUp} className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
            Where I focus
          </p>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {profile.focus.map((item) => (
              <div key={item.title} className="bg-surface p-5">
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.copy}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="border-t border-line pt-6">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-cobalt">
            How I work
          </p>
          <div className="divide-y divide-line">
            {profile.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="grid gap-2 py-4 sm:grid-cols-[4.5rem_1fr] sm:gap-4"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-secondary">
                  0{index + 1}
                </p>
                <div>
                  <h3 className="text-base font-semibold text-ink">{pillar.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{pillar.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function PersonalPanel() {
  const { personal } = profile;

  return (
    <div className="space-y-14 md:space-y-16">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">Off duty</p>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {personal.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{personal.intro}</p>
      </header>

      <section aria-labelledby="about-fitness-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
              Lifestyle
            </p>
            <h4 id="about-fitness-heading" className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
              {personal.fitness.eyebrow}
            </h4>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Everyday habit
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <figure className="group overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="overflow-hidden">
              <img
                src={personal.fitness.image}
                alt={personal.fitness.alt}
                className={`aspect-[16/11] w-full object-cover object-center ${MEDIA_ZOOM}`}
                loading="lazy"
              />
            </div>
            <figcaption className="border-t border-line px-4 py-3.5 sm:px-5">
              <p className="text-base font-semibold text-ink sm:text-lg">{personal.fitness.title}</p>
              <p className="mt-1 text-sm text-muted">
                A quiet part of the week that keeps everything else steadier.
              </p>
            </figcaption>
          </figure>

          <div className="space-y-5">
            <p className="text-base leading-relaxed text-ink/90 sm:text-lg">{personal.fitness.lead}</p>
            <p className="text-sm leading-relaxed text-muted sm:text-base">{personal.fitness.body}</p>
            <ul className="space-y-3 border-t border-line pt-4">
              {personal.fitness.points.map((point) => (
                <li key={point.label} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                    {point.label}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">{point.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-football-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
              {personal.football.eyebrow}
            </p>
            <h4 id="about-football-heading" className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
              Messi &amp; FC Barcelona
            </h4>
          </div>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {personal.football.story}
        </p>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          <InterestMedia
            image={personal.football.messi.image}
            alt={personal.football.messi.alt}
            title={personal.football.messi.label}
            objectPosition="object-center"
          />
          <InterestMedia
            image={personal.football.barca.image}
            alt={personal.football.barca.alt}
            title={personal.football.barca.label}
            objectPosition="object-center"
          />
        </div>
      </section>

      <section aria-labelledby="about-esports-heading" className="space-y-6">
        <div className="border-b border-line pb-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
            {personal.esports.eyebrow}
          </p>
          <h4 id="about-esports-heading" className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
            Long-standing fandoms
          </h4>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {personal.esports.intro}
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <EsportsStory
            image={personal.esports.t1.image}
            alt={personal.esports.t1.alt}
            title={personal.esports.t1.title}
            detail={personal.esports.t1.detail}
            label={personal.esports.t1.label}
            copy={personal.esports.t1.copy}
          />
          <EsportsStory
            image={personal.esports.navi.image}
            alt={personal.esports.navi.alt}
            title={personal.esports.navi.title}
            detail={personal.esports.navi.detail}
            label={personal.esports.navi.label}
            copy={personal.esports.navi.copy}
          />
        </div>
      </section>

      <section aria-labelledby="about-music-heading" className="space-y-6">
        <div className="border-b border-line pb-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
            {personal.music.eyebrow}
          </p>
          <h4 id="about-music-heading" className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
            What I keep coming back to
          </h4>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {personal.music.intro}
        </p>

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          <MusicStory
            image={personal.music.eminem.image}
            alt={personal.music.eminem.alt}
            name={personal.music.eminem.name}
            copy={personal.music.eminem.copy}
            objectPosition="object-[center_20%]"
            favoriteLabel={personal.music.eminem.favoriteLabel}
            tracks={personal.music.eminem.tracks}
          />
          <MusicStory
            image={personal.music.dsk.image}
            alt={personal.music.dsk.alt}
            name={personal.music.dsk.name}
            copy={personal.music.dsk.copy}
            objectPosition="object-top"
            favoriteLabel={personal.music.dsk.favoriteLabel}
            tracks={personal.music.dsk.tracks}
          />
        </div>
      </section>
    </div>
  );
}

function InterestMedia({
  image,
  alt,
  title,
  objectPosition = 'object-center',
}: {
  image: string;
  alt: string;
  title: string;
  objectPosition?: string;
}) {
  return (
    <figure className="group overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={image}
          alt={alt}
          className={`h-full w-full object-cover ${objectPosition} ${MEDIA_ZOOM}`}
          loading="lazy"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#191B1A]/90 via-[#191B1A]/40 to-transparent"
        />
        <figcaption className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-5 sm:pb-5">
          <p className="text-lg font-semibold text-[#F1EFE8]">{title}</p>
        </figcaption>
      </div>
    </figure>
  );
}

function EsportsStory({
  image,
  alt,
  title,
  detail,
  label,
  copy,
}: {
  image: string;
  alt: string;
  title: string;
  detail: string;
  label: string;
  copy: string;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={image}
          alt={alt}
          className={`h-full w-full object-cover object-center ${MEDIA_ZOOM}`}
          loading="lazy"
        />
      </div>
      <div className="space-y-3 border-t border-line px-4 py-5 sm:px-5">
        <div>
          <p className="text-lg font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm text-muted">{detail}</p>
          <p className="sr-only">{label}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">{copy}</p>
      </div>
    </article>
  );
}

function MusicStory({
  image,
  alt,
  name,
  copy,
  favoriteLabel,
  tracks,
  objectPosition = 'object-center',
}: {
  image: string;
  alt: string;
  name: string;
  copy: string;
  favoriteLabel: string;
  tracks: readonly {
    id: string;
    title: string;
    artist: string;
    src: string;
  }[];
  objectPosition?: string;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-ink">
        <img
          src={image}
          alt={alt}
          className={`h-full w-full object-cover ${objectPosition} ${MEDIA_ZOOM}`}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 border-t border-line px-4 py-5 sm:px-5">
        <div>
          <p className="text-xl font-semibold tracking-tight text-ink">{name}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">{copy}</p>
        <div className="mt-auto space-y-2.5 pt-1">
          <p className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-cobalt">
            <Heart size={12} className="fill-cobalt text-cobalt" aria-hidden />
            {favoriteLabel}
          </p>
          <div className="space-y-2.5">
            {tracks.map((track) => (
              <TrackPlayer
                key={track.id}
                id={track.id}
                src={track.src}
                title={track.title}
                artist={track.artist}
                accent="#5658D8"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
