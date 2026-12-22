import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Gamepad2,
  Mail,
  MapPin,
  Music,
  Phone,
  Play,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { education, languages } from '../../data/education';
import { experience } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skills } from '../../data/skills';
import { socials } from '../../data/socials';
import { cn } from '../../lib/cn';
import {
  LIGHTING_MOODS,
  ROUTINE_STATES,
  type PanelTab,
  type RoutineState,
  type TimeOfDay,
} from './roomData';

interface RoomPanelProps {
  activeTab: PanelTab | null;
  onSelectTab: (tab: PanelTab) => void;
  onClose: () => void;
  routine: RoutineState;
  onRoutineChange: (r: RoutineState) => void;
  mood: TimeOfDay;
  onMoodChange: (m: TimeOfDay) => void;
  onPlayTrack: (trackId: string) => void;
}

const TABS: { id: PanelTab; label: string; icon: typeof Code2 }[] = [
  { id: 'work', label: 'Work', icon: Code2 },
  { id: 'experience', label: 'Skills', icon: Briefcase },
  { id: 'about', label: 'About', icon: User },
  { id: 'music', label: 'Music', icon: Music },
  { id: 'play', label: 'Play', icon: Gamepad2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function RoomPanel({
  activeTab,
  onSelectTab,
  onClose,
  routine,
  onRoutineChange,
  mood,
  onMoodChange,
  onPlayTrack,
}: RoomPanelProps) {
  return (
    <AnimatePresence>
      {activeTab && (
        <motion.aside
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 28 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Room object details"
          className="fixed bottom-20 right-4 top-16 z-30 flex w-[min(440px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#12131c]/88 text-[#f1efe8] shadow-2xl backdrop-blur-2xl sm:bottom-24 sm:right-6 sm:top-20"
        >
          {/* Header + Tab Pills */}
          <div className="border-b border-white/10 px-5 pt-4 pb-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[#c7f36b]">
                Ha&apos;s Room · Inspector
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className={cn(
                      'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] transition',
                      active
                        ? 'bg-[#c7f36b] font-semibold text-[#191b1a]'
                        : 'border border-white/10 bg-white/5 text-white/70 hover:text-white',
                    )}
                  >
                    <Icon size={11} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="room-scroll flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {activeTab === 'work' && (
              <>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Selected Projects</h2>
                  <p className="mt-1 text-xs text-white/65">
                    Full-stack web, mobile, and AI-powered products shipped end-to-end.
                  </p>
                </div>

                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/20"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#c7f36b]">
                            {proj.number} · {proj.category}
                          </span>
                          <h3 className="mt-0.5 text-base font-bold">{proj.name}</h3>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {proj.source && (
                            <a
                              href={proj.source.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${proj.name} source`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white"
                            >
                              <SocialIcon id="github" size={13} />
                            </a>
                          )}
                          {proj.website && (
                            <a
                              href={proj.website.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={proj.website.label}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c7f36b] text-[#191b1a] hover:opacity-90"
                            >
                              <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>

                      {proj.screenshots[0] && (
                        <img
                          src={proj.screenshots[0].src}
                          alt={proj.screenshots[0].alt}
                          className="mt-3 h-32 w-full rounded-xl border border-white/10 object-cover"
                          loading="lazy"
                        />
                      )}

                      <p className="mt-3 text-xs leading-relaxed text-white/75">
                        {proj.tagline}
                      </p>

                      {proj.highlight && (
                        <p className="mt-2 font-mono text-[0.62rem] text-[#9b7bff]">
                          {proj.highlight}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[0.6rem] text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'experience' && (
              <>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Experience &amp; Skills</h2>
                  <p className="mt-1 text-xs text-white/65">
                    Engineering across Finland, Norway, Denmark, and Vietnam.
                  </p>
                </div>

                <div className="space-y-3">
                  {experience.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold">{exp.role}</h3>
                        <span className="font-mono text-[0.6rem] text-white/55">{exp.period}</span>
                      </div>
                      <p className="text-xs font-medium text-[#c7f36b]">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-white/75">
                        {exp.highlights[0]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#9b7bff]">
                    Education
                  </span>
                  <h3 className="mt-1 text-sm font-bold">{education.school}</h3>
                  <p className="text-xs text-white/75">
                    {education.degree} ({education.period}) · GPA {education.gpa}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.65rem] text-white/80"
                      >
                        {lang.name} · {lang.level}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/60">
                    Technical Stack
                  </span>
                  {skills.map((grp) => (
                    <div key={grp.id}>
                      <p className="mb-1.5 text-xs font-semibold text-white/85">{grp.label}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[0.6rem] text-white/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'about' && (
              <>
                <div className="flex items-center gap-3.5">
                  <img
                    src={profile.avatar}
                    alt={profile.fullName}
                    className="h-14 w-14 rounded-2xl border border-white/15 object-cover"
                  />
                  <div>
                    <h2 className="text-lg font-bold tracking-tight">{profile.fullName}</h2>
                    <p className="text-xs text-[#c7f36b]">{profile.subtitle}</p>
                    <p className="font-mono text-[0.62rem] text-white/60">{profile.location}</p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-white/80">{profile.summary}</p>

                {/* Football */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#c7f36b]">
                    {profile.personal.football.eyebrow}
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <img
                      src={profile.personal.football.messi.image}
                      alt={profile.personal.football.messi.alt}
                      className="h-24 w-full rounded-xl object-cover"
                    />
                    <img
                      src={profile.personal.football.barca.image}
                      alt={profile.personal.football.barca.alt}
                      className="h-24 w-full rounded-xl object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                    {profile.personal.football.story}
                  </p>
                </div>

                {/* Gym */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#9b7bff]">
                    {profile.personal.fitness.eyebrow}
                  </span>
                  <h3 className="mt-1 text-sm font-bold">{profile.personal.fitness.title}</h3>
                  <img
                    src={profile.personal.fitness.image}
                    alt={profile.personal.fitness.alt}
                    className="mt-2.5 h-28 w-full rounded-xl object-cover"
                  />
                  <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                    {profile.personal.fitness.lead}
                  </p>
                </div>
              </>
            )}

            {activeTab === 'music' && (
              <>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Vinyl &amp; Room Radio</h2>
                  <p className="mt-1 text-xs text-white/65">{profile.personal.music.intro}</p>
                </div>

                {[profile.personal.music.eminem, profile.personal.music.dsk].map((artist) => (
                  <div
                    key={artist.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={artist.image}
                        alt={artist.alt}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="text-sm font-bold">{artist.name}</h3>
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/55">
                          {artist.favoriteLabel}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/75">{artist.copy}</p>
                    <div className="mt-3 space-y-1.5">
                      {artist.tracks.map((track) => (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => onPlayTrack(track.id)}
                          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs transition hover:border-[#c7f36b]/40 hover:bg-white/10"
                        >
                          <span className="font-medium">{track.title}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-[0.6rem] text-[#c7f36b]">
                            <Play size={11} /> Play
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}

            {activeTab === 'play' && (
              <>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Daily Routine &amp; Gaming</h2>
                  <p className="mt-1 text-xs text-white/65">
                    Control Ha&apos;s live activity and room atmosphere, or explore his esports teams.
                  </p>
                </div>

                {/* Character Routine Switcher */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex items-center gap-2">
                    <Sparkles size={13} className="text-[#c7f36b]" />
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/80">
                      Character Activity
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {ROUTINE_STATES.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => onRoutineChange(r.id)}
                        className={cn(
                          'cursor-pointer rounded-xl border px-3 py-2 text-left transition',
                          routine === r.id
                            ? 'border-[#c7f36b] bg-[#c7f36b]/15 text-white'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10',
                        )}
                      >
                        <p className="text-xs font-semibold">{r.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lighting Mood Switcher */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex items-center gap-2">
                    <Sun size={13} className="text-[#9b7bff]" />
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/80">
                      Lighting &amp; Time of Day
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                    {(Object.keys(LIGHTING_MOODS) as TimeOfDay[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onMoodChange(m)}
                        className={cn(
                          'cursor-pointer rounded-xl border py-2 font-mono text-[0.62rem] uppercase tracking-[0.08em] transition',
                          mood === m
                            ? 'border-[#9b7bff] bg-[#9b7bff]/20 font-semibold text-white'
                            : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10',
                        )}
                      >
                        {LIGHTING_MOODS[m].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Esports: T1 & NAVI */}
                <div className="space-y-3">
                  {[profile.personal.esports.t1, profile.personal.esports.navi].map((team) => (
                    <div
                      key={team.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={team.image}
                          alt={team.alt}
                          className="h-12 w-16 rounded-xl object-cover"
                        />
                        <div>
                          <h3 className="text-sm font-bold">{team.title}</h3>
                          <p className="font-mono text-[0.6rem] text-[#c7f36b]">
                            {team.detail} · {team.since}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-white/75">{team.copy}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'contact' && (
              <>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Get in Touch</h2>
                  <p className="mt-1 text-xs text-white/65">{profile.availability}</p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-[#c7f36b]/40"
                  >
                    <Mail size={16} className="text-[#c7f36b]" />
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/55">
                        Email
                      </p>
                      <p className="text-xs font-medium">{profile.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-[#c7f36b]/40"
                  >
                    <Phone size={16} className="text-[#9b7bff]" />
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/55">
                        Phone
                      </p>
                      <p className="text-xs font-medium">{profile.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                    <MapPin size={16} className="text-white/70" />
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/55">
                        Location
                      </p>
                      <p className="text-xs font-medium">{profile.location}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {socials
                    .filter((s) => s.id === 'github' || s.id === 'linkedin')
                    .map((s) => (
                      <a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-2.5 text-xs font-medium transition hover:bg-white/15"
                      >
                        {s.id === 'github' ? (
                          <SocialIcon id="github" size={14} />
                        ) : (
                          <SocialIcon id="linkedin" size={14} />
                        )}
                        <span>{s.label}</span>
                      </a>
                    ))}
                </div>

                <a
                  href={profile.resume}
                  download="Ha-Dang-Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#c7f36b] py-3 text-xs font-semibold text-[#191b1a] shadow-lg transition hover:opacity-90"
                >
                  <Download size={14} />
                  <span>{profile.resumeLabel}</span>
                </a>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
