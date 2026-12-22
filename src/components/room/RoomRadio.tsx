import { AnimatePresence, motion } from 'framer-motion';
import {
  Disc3,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { claimAudioPlayback, registerAudioPlayer } from '../../lib/audioPlayback';
import { cn } from '../../lib/cn';

export type RadioPlaylist = 'all' | 'eminem' | 'dsk';

export interface RadioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  group: 'eminem' | 'dsk';
}

const ALL_TRACKS: RadioTrack[] = [
  ...profile.personal.music.eminem.tracks.map((t) => ({ ...t, group: 'eminem' as const })),
  ...profile.personal.music.dsk.tracks.map((t) => ({ ...t, group: 'dsk' as const })),
];

export interface RoomRadioHandle {
  playTrack: (trackId: string) => void;
}

interface RoomRadioProps {
  open: boolean;
  onClose: () => void;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  active: boolean;
}

export const RoomRadio = forwardRef<RoomRadioHandle, RoomRadioProps>(function RoomRadio(
  { open, onClose, isPlaying, onPlayingChange, active },
  ref,
) {
  const [playlist, setPlaylist] = useState<RadioPlaylist>('all');
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [ambientMode, setAmbientMode] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientCtxRef = useRef<AudioContext | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);

  const filteredTracks = useMemo(() => {
    if (playlist === 'all') return ALL_TRACKS;
    return ALL_TRACKS.filter((t) => t.group === playlist);
  }, [playlist]);

  const currentTrack = filteredTracks[trackIndex % filteredTracks.length] ?? ALL_TRACKS[0];

  const stopAmbient = useCallback(() => {
    if (ambientCtxRef.current) {
      ambientCtxRef.current.close().catch(() => {});
      ambientCtxRef.current = null;
      ambientGainRef.current = null;
    }
  }, []);

  const startAmbient = useCallback(() => {
    if (ambientCtxRef.current) return;
    try {
      const ctx = new AudioContext();
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.04;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 380;

      const gain = ctx.createGain();
      gain.gain.value = muted ? 0 : volume * 0.22;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      ambientCtxRef.current = ctx;
      ambientGainRef.current = gain;
    } catch {
      // Ignore Web Audio errors if blocked
    }
  }, [muted, volume]);

  // Register with global exclusive audio registry
  useEffect(() => {
    return registerAudioPlayer('room-radio', () => {
      audioRef.current?.pause();
      onPlayingChange(false);
    });
  }, [onPlayingChange]);

  // Pause when leaving Interactive Room mode
  useEffect(() => {
    if (!active) {
      audioRef.current?.pause();
      onPlayingChange(false);
      stopAmbient();
    }
  }, [active, onPlayingChange, stopAmbient]);

  // Sync volume & mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
    if (ambientGainRef.current) {
      ambientGainRef.current.gain.value = muted ? 0 : volume * 0.22;
    }
  }, [volume, muted]);

  // Sync ambient mode
  useEffect(() => {
    if (ambientMode && active) {
      startAmbient();
    } else {
      stopAmbient();
    }
    return () => stopAmbient();
  }, [ambientMode, active, startAmbient, stopAmbient]);

  useImperativeHandle(
    ref,
    () => ({
      playTrack: (trackId: string) => {
        const idx = ALL_TRACKS.findIndex((t) => t.id === trackId);
        if (idx === -1) return;
        setPlaylist('all');
        setTrackIndex(idx);
        setTimeout(() => {
          if (audioRef.current) {
            claimAudioPlayback('room-radio');
            audioRef.current.play().then(() => onPlayingChange(true)).catch(() => {});
          }
        }, 40);
      },
    }),
    [onPlayingChange],
  );

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      onPlayingChange(false);
    } else {
      claimAudioPlayback('room-radio');
      audio.play().then(() => onPlayingChange(true)).catch(() => {});
    }
  };

  const stepTrack = (delta: number) => {
    const next = (trackIndex + delta + filteredTracks.length) % filteredTracks.length;
    setTrackIndex(next);
    if (isPlaying) {
      setTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, 40);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="none"
        onEnded={() => stepTrack(1)}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed right-4 top-16 z-40 w-[min(320px,calc(100vw-2rem))] rounded-3xl border border-white/15 bg-[#13141d]/90 p-4 text-[#f1efe8] shadow-2xl backdrop-blur-xl sm:right-6 sm:top-20"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Disc3
                  size={16}
                  className={cn('text-[#c7f36b]', isPlaying && 'animate-spin')}
                  style={{ animationDuration: '3s' }}
                />
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/80">
                  Room Radio
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Room Radio"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X size={14} />
              </button>
            </div>

            {/* Now Playing */}
            <div className="mt-3">
              <p className="truncate text-sm font-semibold tracking-tight">{currentTrack.title}</p>
              <p className="font-mono text-[0.68rem] text-white/60">{currentTrack.artist}</p>
            </div>

            {/* Transport Controls */}
            <div className="mt-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepTrack(-1)}
                  aria-label="Previous track"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/15"
                >
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#c7f36b] text-[#191b1a] shadow-[0_0_20px_rgba(199,243,107,0.35)] transition hover:scale-105"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepTrack(1)}
                  aria-label="Next track"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/15"
                >
                  <SkipForward size={14} />
                </button>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                  className="cursor-pointer text-white/70 transition hover:text-white"
                >
                  {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    setMuted(false);
                    setVolume(parseFloat(e.target.value));
                  }}
                  aria-label="Volume"
                  className="h-1 w-20 cursor-pointer accent-[#c7f36b]"
                />
              </div>
            </div>

            {/* Playlist Selection */}
            <div className="mt-4 flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
              {(['all', 'eminem', 'dsk'] as const).map((pl) => (
                <button
                  key={pl}
                  type="button"
                  onClick={() => {
                    setPlaylist(pl);
                    setTrackIndex(0);
                  }}
                  className={cn(
                    'flex-1 cursor-pointer rounded-full py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] transition',
                    playlist === pl
                      ? 'bg-white/15 font-semibold text-white'
                      : 'text-white/55 hover:text-white',
                  )}
                >
                  {pl === 'all' ? 'All' : pl === 'eminem' ? 'Eminem' : 'DSK'}
                </button>
              ))}
            </div>

            {/* Ambient Mode */}
            <button
              type="button"
              onClick={() => setAmbientMode((v) => !v)}
              className={cn(
                'mt-3 flex w-full cursor-pointer items-center justify-between rounded-2xl border px-3 py-2 text-xs transition',
                ambientMode
                  ? 'border-[#9b7bff]/50 bg-[#9b7bff]/15 text-white'
                  : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10',
              )}
            >
              <span className="flex items-center gap-2">
                <Sparkles size={13} className="text-[#9b7bff]" />
                <span>Ambient Room Sound</span>
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em]">
                {ambientMode ? 'ON' : 'OFF'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
