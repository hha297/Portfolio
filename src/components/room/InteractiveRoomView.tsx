import {
  AlignLeft,
  Box,
  Briefcase,
  Code2,
  Gamepad2,
  Layers,
  Mail,
  Maximize2,
  Minimize2,
  Moon,
  Music,
  RotateCcw,
  Sun,
  Sunrise,
  Sunset,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { cn } from '../../lib/cn';
import type { ViewMode } from '../spatial/SpatialNav';
import { IsometricRoomArt } from './IsometricRoomArt';
import {
  LIGHTING_MOODS,
  ROOM_HOTSPOTS,
  ROUTINE_STATES,
  type PanelTab,
  type RoomObjectId,
  type RoutineState,
  type TimeOfDay,
} from './roomData';
import { RoomPanel } from './RoomPanel';
import { RoomRadio, type RoomRadioHandle } from './RoomRadio';

interface InteractiveRoomViewProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  active: boolean;
}

const BOTTOM_NAV: {
  id: PanelTab;
  label: string;
  hotspot: RoomObjectId;
  icon: typeof Code2;
}[] = [
  { id: 'work', label: 'Work', hotspot: 'workstation', icon: Code2 },
  { id: 'about', label: 'About', hotspot: 'gallery', icon: User },
  { id: 'music', label: 'Music', hotspot: 'vinyl', icon: Music },
  { id: 'play', label: 'Play', hotspot: 'gaming', icon: Gamepad2 },
  { id: 'contact', label: 'Contact', hotspot: 'coffeetable', icon: Mail },
];

const MOOD_ICONS: Record<TimeOfDay, typeof Sun> = {
  morning: Sunrise,
  afternoon: Sun,
  evening: Sunset,
  night: Moon,
};

export function InteractiveRoomView({ mode, onModeChange, active }: InteractiveRoomViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mood, setMood] = useState<TimeOfDay>('night');
  const [routine, setRoutine] = useState<RoutineState>('coding');
  const [manualRoutine, setManualRoutine] = useState(false);
  const [focusedObject, setFocusedObject] = useState<RoomObjectId | null>(null);
  const [activeTab, setActiveTab] = useState<PanelTab | null>(null);
  const [radioOpen, setRadioOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const radioRef = useRef<RoomRadioHandle | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Gentle automatic daily routine cycle unless user picks one manually
  useEffect(() => {
    if (!active || manualRoutine) return;
    const order: RoutineState[] = ['coding', 'coffee', 'stretching', 'gaming', 'relaxing'];
    const id = window.setInterval(() => {
      setRoutine((prev) => {
        const idx = order.indexOf(prev);
        return order[(idx + 1) % order.length];
      });
    }, 26000);
    return () => window.clearInterval(id);
  }, [active, manualRoutine]);

  const handleSelectObject = useCallback((id: RoomObjectId) => {
    setFocusedObject(id);
    setActiveTab(ROOM_HOTSPOTS[id].panel);
  }, []);

  const handleBottomNav = (item: (typeof BOTTOM_NAV)[number]) => {
    if (activeTab === item.id && focusedObject === item.hotspot) {
      setFocusedObject(null);
      setActiveTab(null);
    } else {
      setFocusedObject(item.hotspot);
      setActiveTab(item.id);
    }
  };

  const handleTabSelect = (tab: PanelTab) => {
    setActiveTab(tab);
    const map: Record<PanelTab, RoomObjectId> = {
      work: 'workstation',
      experience: 'bookshelf',
      about: 'gallery',
      music: 'vinyl',
      play: 'gaming',
      contact: 'coffeetable',
    };
    setFocusedObject(map[tab]);
  };

  const handleMoodChange = (nextMood: TimeOfDay) => {
    setMood(nextMood);
    if (!manualRoutine) {
      setRoutine(LIGHTING_MOODS[nextMood].defaultRoutine);
    }
  };

  const handleRoutineChange = (nextRoutine: RoutineState) => {
    setManualRoutine(true);
    setRoutine(nextRoutine);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleResetView = () => {
    setFocusedObject(null);
    setActiveTab(null);
  };

  const currentRoutineLabel =
    ROUTINE_STATES.find((r) => r.id === routine)?.label ?? 'Coding';

  return (
    <div
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden font-display text-[#f1efe8]"
      style={{ background: LIGHTING_MOODS[mood].bgGradient }}
    >
      {/* 2.5D Isometric Illustrated Diorama */}
      <IsometricRoomArt
        mood={mood}
        routine={routine}
        focusedObject={focusedObject}
        onSelectObject={handleSelectObject}
        isMusicPlaying={isMusicPlaying}
      />

      {/* TOP-LEFT: Brand + HA'S ROOM + Live Activity Pill */}
      <header className="pointer-events-none fixed left-4 top-4 z-30 flex items-center gap-2.5 sm:left-6 sm:top-5">
        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[#12131c]/80 px-3.5 py-2 backdrop-blur-xl transition hover:border-white/30"
        >
          <img
            src={profile.logo}
            alt={profile.wordmark}
            className="h-5 w-5 object-contain"
            width={20}
            height={20}
          />
          <span className="text-xs font-bold tracking-[0.12em] uppercase">
            HA&apos;S ROOM
          </span>
        </button>

        <div className="pointer-events-auto hidden items-center gap-2 rounded-full border border-white/10 bg-[#12131c]/70 px-3 py-1.5 backdrop-blur-xl sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#c7f36b]" />
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/80">
            {currentRoutineLabel} · {LIGHTING_MOODS[mood].label}
          </span>
        </div>

        {focusedObject && (
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset camera view"
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#12131c]/80 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#c7f36b] backdrop-blur-xl transition hover:bg-white/15"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">Overview</span>
          </button>
        )}
      </header>

      {/* TOP-RIGHT: Time of Day, Sound, Fullscreen, Mode Switcher */}
      <div className="fixed right-4 top-4 z-30 flex items-center gap-2 sm:right-6 sm:top-5">
        {/* Time-of-Day Mood Switcher */}
        <div
          role="group"
          aria-label="Lighting mood"
          className="hidden items-center gap-0.5 rounded-full border border-white/15 bg-[#12131c]/80 p-1 backdrop-blur-xl md:flex"
        >
          {(Object.keys(LIGHTING_MOODS) as TimeOfDay[]).map((m) => {
            const Icon = MOOD_ICONS[m];
            const isSelected = mood === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => handleMoodChange(m)}
                aria-label={`${LIGHTING_MOODS[m].label} lighting`}
                title={LIGHTING_MOODS[m].label}
                className={cn(
                  'flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition',
                  isSelected
                    ? 'bg-[#9b7bff] text-white shadow-sm'
                    : 'text-white/60 hover:text-white',
                )}
              >
                <Icon size={13} />
              </button>
            );
          })}
        </div>

        {/* Sound / Room Radio Toggle */}
        <button
          type="button"
          onClick={() => setRadioOpen((v) => !v)}
          aria-label="Toggle Room Radio"
          className={cn(
            'flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 backdrop-blur-xl transition',
            radioOpen || isMusicPlaying
              ? 'border-[#c7f36b]/50 bg-[#c7f36b]/15 text-[#c7f36b]'
              : 'border-white/15 bg-[#12131c]/80 text-white/80 hover:text-white',
          )}
        >
          {isMusicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
          <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.12em] sm:inline">
            Radio
          </span>
        </button>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#12131c]/80 text-white/80 backdrop-blur-xl transition hover:text-white sm:flex"
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>

        {/* 3-Mode Switcher */}
        <div
          role="group"
          aria-label="Switch portfolio mode"
          className="flex items-center gap-0.5 rounded-full border border-white/15 bg-[#12131c]/85 p-1 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => onModeChange('spatial')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition',
              mode === 'spatial'
                ? 'bg-[#c7f36b] font-semibold text-[#191b1a]'
                : 'text-white/65 hover:text-white',
            )}
          >
            <Layers size={11} />
            <span className="hidden sm:inline">Spatial</span>
          </button>
          <button
            type="button"
            onClick={() => onModeChange('minimal')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition',
              mode === 'minimal'
                ? 'bg-[#c7f36b] font-semibold text-[#191b1a]'
                : 'text-white/65 hover:text-white',
            )}
          >
            <AlignLeft size={11} />
            <span className="hidden sm:inline">Minimal</span>
          </button>
          <button
            type="button"
            onClick={() => onModeChange('room')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition',
              mode === 'room'
                ? 'bg-[#c7f36b] font-semibold text-[#191b1a]'
                : 'text-white/65 hover:text-white',
            )}
          >
            <Box size={11} />
            <span>Room</span>
          </button>
        </div>
      </div>

      {/* BOTTOM-LEFT: Interaction Hints */}
      <div className="pointer-events-none fixed bottom-6 left-6 z-20 hidden flex-col gap-1 lg:flex">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">
          Move cursor to explore
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">
          Click objects to interact
        </span>
      </div>

      {/* BOTTOM-CENTER: Navigation Dock */}
      <nav
        aria-label="Room sections"
        className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-[#12131c]/85 p-1.5 shadow-2xl backdrop-blur-xl sm:bottom-6"
      >
        {BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const isCurrent = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleBottomNav(item)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition sm:px-4',
                isCurrent
                  ? 'bg-[#c7f36b] font-semibold text-[#191b1a] shadow-[0_0_20px_rgba(199,243,107,0.3)]'
                  : 'text-white/75 hover:bg-white/10 hover:text-white',
              )}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => handleTabSelect('experience')}
          aria-label="Experience and Skills"
          className={cn(
            'hidden cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition sm:inline-flex',
            activeTab === 'experience'
              ? 'bg-[#c7f36b] font-semibold text-[#191b1a]'
              : 'text-white/75 hover:bg-white/10 hover:text-white',
          )}
        >
          <Briefcase size={14} />
          <span>Skills</span>
        </button>
      </nav>

      {/* Room Radio Widget */}
      <RoomRadio
        ref={radioRef}
        open={radioOpen}
        onClose={() => setRadioOpen(false)}
        isPlaying={isMusicPlaying}
        onPlayingChange={setIsMusicPlaying}
        active={active}
      />

      {/* Contextual Information Panel */}
      <RoomPanel
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
        onClose={handleResetView}
        routine={routine}
        onRoutineChange={handleRoutineChange}
        mood={mood}
        onMoodChange={handleMoodChange}
        onPlayTrack={(trackId) => {
          setRadioOpen(true);
          radioRef.current?.playTrack(trackId);
        }}
      />
    </div>
  );
}
