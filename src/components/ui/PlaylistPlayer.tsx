import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import {
  claimAudioPlayback,
  registerAudioPlayer,
} from '../../lib/audioPlayback';
import { cn } from '../../lib/cn';

export type PlaylistTrack = {
  id: string;
  title: string;
  artist: string;
  src: string;
};

type PlaylistPlayerProps = {
  id: string;
  tracks: readonly PlaylistTrack[];
  accent?: string;
  className?: string;
};

const BAR_COUNT = 5;
const IDLE_LEVELS = Array.from({ length: BAR_COUNT }, () => 0.18);

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function PlaylistPlayer({
  id,
  tracks,
  accent = '#5658D8',
  className,
}: PlaylistPlayerProps) {
  const labelId = useId();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const seekingRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const rafRef = useRef<number | null>(null);
  const autoPlayNextRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [levels, setLevels] = useState<number[]>(IDLE_LEVELS);

  const activeTrack = tracks[activeIndex] ?? tracks[0];

  const pauseLocal = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  useEffect(() => registerAudioPlayer(id, pauseLocal), [id, pauseLocal]);

  const ensureAudioGraph = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const AudioCtx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!sourceRef.current) {
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.52;
      analyser.minDecibels = -85;
      analyser.maxDecibels = -18;

      const source = ctx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(ctx.destination);

      analyserRef.current = analyser;
      sourceRef.current = source;
      freqDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = () => {
      const analyser = analyserRef.current;
      const data = freqDataRef.current;
      if (analyser && data) {
        analyser.getByteFrequencyData(data);
        const step = Math.max(1, Math.floor(data.length / (BAR_COUNT * 2)));
        const next: number[] = [];
        for (let i = 0; i < BAR_COUNT; i++) {
          let sum = 0;
          for (let j = 0; j < step; j++) {
            sum += data[i * step + j] ?? 0;
          }
          const avg = sum / step / 255;
          next.push(Math.min(1, Math.max(0.18, avg * 1.35)));
        }
        setLevels(next);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, reducedMotion]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setIsReady(true);
      setError(null);
      if (autoPlayNextRef.current) {
        autoPlayNextRef.current = false;
        claimAudioPlayback(id);
        void ensureAudioGraph().catch(() => undefined);
        audio.play().catch(() => setIsPlaying(false));
      }
    };
    const onTime = () => {
      if (!seekingRef.current) setCurrentTime(audio.currentTime);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => {
      setIsPlaying(false);
      setLevels(IDLE_LEVELS);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setLevels(IDLE_LEVELS);
      if (activeIndex < tracks.length - 1) {
        autoPlayNextRef.current = true;
        setCurrentTime(0);
        setActiveIndex((prev) => prev + 1);
      } else {
        setCurrentTime(0);
        audio.currentTime = 0;
      }
    };
    const onError = () => {
      setIsPlaying(false);
      setLevels(IDLE_LEVELS);
      setError('Unable to load this track.');
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('durationchange', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    if (audio.readyState >= 1) onLoaded();

    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('durationchange', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [id, activeIndex, tracks.length, ensureAudioGraph]);

  const selectTrack = async (index: number, autoplay = true) => {
    if (index === activeIndex) {
      await togglePlayback();
      return;
    }
    setError(null);
    setCurrentTime(0);
    setDuration(0);
    setIsReady(false);
    autoPlayNextRef.current = autoplay;
    setActiveIndex(index);
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || error) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    claimAudioPlayback(id);
    try {
      await ensureAudioGraph();
      await audio.play();
    } catch {
      setIsPlaying(false);
      setError('Playback was blocked. Try again.');
    }
  };

  const seekTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(value)) return;
    const next = Math.min(Math.max(value, 0), duration || value);
    audio.currentTime = next;
    setCurrentTime(next);
  };

  const onSeekInput = (event: ChangeEvent<HTMLInputElement>) => {
    seekTo(Number(event.target.value));
  };

  const onSeekPointerDown = (_event: ReactPointerEvent<HTMLInputElement>) => {
    void _event;
    seekingRef.current = true;
  };

  const onSeekPointerUp = (event: ReactPointerEvent<HTMLInputElement>) => {
    seekingRef.current = false;
    seekTo(Number(event.currentTarget.value));
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-bg/65',
        isPlaying && 'border-cobalt/40',
        className,
      )}
    >
      <audio
        ref={audioRef}
        src={activeTrack?.src}
        preload="metadata"
        playsInline
        crossOrigin="anonymous"
      />

      {/* Active Deck */}
      <div className="p-3.5 sm:p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlayback}
            disabled={Boolean(error)}
            aria-labelledby={labelId}
            aria-pressed={isPlaying}
            className={cn(
              'relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors',
              isPlaying
                ? 'border-transparent text-white'
                : 'border-line bg-surface text-ink hover:border-cobalt hover:text-cobalt',
              error && 'cursor-not-allowed opacity-50',
            )}
            style={isPlaying ? { backgroundColor: accent } : undefined}
          >
            {isPlaying ? (
              <Pause size={15} fill="currentColor" />
            ) : (
              <Play size={15} fill="currentColor" className="translate-x-px" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <p id={labelId} className="truncate text-sm font-semibold text-ink">
              {activeTrack?.title}
            </p>
            <p className="truncate font-mono text-[0.68rem] text-muted">
              {activeTrack?.artist} · Track {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(tracks.length).padStart(2, '0')}
            </p>
          </div>

          {/* Prev / Next Controls + Equalizer */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                void selectTrack((activeIndex - 1 + tracks.length) % tracks.length, isPlaying)
              }
              aria-label="Previous track"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
            >
              <SkipBack size={13} />
            </button>
            <button
              type="button"
              onClick={() => void selectTrack((activeIndex + 1) % tracks.length, isPlaying)}
              aria-label="Next track"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
            >
              <SkipForward size={13} />
            </button>

            <span
              className={cn(
                'ml-1 flex h-6 w-6 shrink-0 items-end justify-center gap-[2.5px] pb-0.5',
                !isPlaying && 'opacity-35',
              )}
              aria-hidden
            >
              {levels.map((level, index) => (
                <span
                  key={index}
                  className="w-[2.5px] rounded-full transition-[height] duration-75 ease-out"
                  style={{
                    backgroundColor: accent,
                    height: `${Math.max(3, Math.round(level * 18))}px`,
                  }}
                />
              ))}
            </span>
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          <label className="sr-only" htmlFor={`${id}-seek`}>
            Seek {activeTrack?.title}
          </label>
          <input
            id={`${id}-seek`}
            type="range"
            min={0}
            max={duration || 0}
            step={0.01}
            value={Math.min(currentTime, duration || currentTime)}
            disabled={!isReady || Boolean(error) || duration <= 0}
            onChange={onSeekInput}
            onPointerDown={onSeekPointerDown}
            onPointerUp={onSeekPointerUp}
            onPointerCancel={() => {
              seekingRef.current = false;
            }}
            className="track-seek h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              background: `linear-gradient(to right, ${accent} ${progress}%, color-mix(in srgb, var(--color-line) 80%, transparent) ${progress}%)`,
              accentColor: accent,
            }}
          />
          <div className="flex items-center justify-between font-mono text-[0.65rem] tabular-nums tracking-wide text-muted">
            <span>{formatTime(currentTime)}</span>
            <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
          </div>
        </div>

        {error ? (
          <p className="mt-2 text-xs text-rose-400" role="status">
            {error}
          </p>
        ) : null}
      </div>

      {/* Playlist Track Rows */}
      <ol className="divide-y divide-line border-t border-line bg-surface/60">
        {tracks.map((track, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => void selectTrack(idx, true)}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors',
                  isCurrent ? 'bg-cobalt/10 text-ink' : 'text-muted hover:bg-surface hover:text-ink',
                )}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      'w-5 shrink-0 font-mono text-[0.68rem] tabular-nums',
                      isCurrent ? 'font-semibold text-cobalt' : 'text-secondary',
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={cn(
                      'truncate text-sm',
                      isCurrent ? 'font-semibold text-ink' : 'font-normal',
                    )}
                  >
                    {track.title}
                  </span>
                </span>

                <span className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-cobalt">
                  {isCurrent && isPlaying ? 'Playing' : isCurrent ? 'Selected' : 'Play'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
