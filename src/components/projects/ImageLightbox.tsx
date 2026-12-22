import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/cn';

type Shot = {
  src: string;
  alt: string;
  label: string;
};

type ImageLightboxProps = {
  open: boolean;
  projectName: string;
  shots: Shot[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

const MIN_SCALE = 1;
const MAX_SCALE = 3.5;

export function ImageLightbox({
  open,
  projectName,
  shots,
  activeIndex,
  onSelect,
  onClose,
}: ImageLightboxProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(
    null,
  );

  const resetZoom = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setDragging(false);
    dragStartRef.current = null;
  }, []);

  const handleClose = useCallback(() => {
    resetZoom();
    onClose();
  }, [resetZoom, onClose]);

  const handleSelect = useCallback(
    (index: number) => {
      resetZoom();
      onSelect(index);
    },
    [resetZoom, onSelect],
  );

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleSelect((activeIndex + 1) % shots.length);
      if (e.key === 'ArrowLeft')
        handleSelect((activeIndex - 1 + shots.length) % shots.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, activeIndex, shots.length, handleSelect, handleClose]);

  if (!open || shots.length === 0) return null;

  const active = shots[activeIndex] ?? shots[0];
  const prevIndex = (activeIndex - 1 + shots.length) % shots.length;
  const nextIndex = (activeIndex + 1) % shots.length;

  const applyScale = (nextRaw: number) => {
    const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(nextRaw.toFixed(2))));
    setScale(next);
    if (next <= 1) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const onWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyScale(scale + delta);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLImageElement>) => {
    if (scale <= 1) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLImageElement>) => {
    if (!dragging || !dragStartRef.current) return;
    setOffset({
      x: dragStartRef.current.origX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.origY + (e.clientY - dragStartRef.current.y),
    });
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLImageElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    dragStartRef.current = null;
  };

  const onDoubleClick = () => {
    if (scale > 1) {
      resetZoom();
    } else {
      applyScale(2);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} screenshot preview`}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/90 p-3 backdrop-blur-md sm:p-6"
      onClick={handleClose}
    >
      {/* Top Bar */}
      <div
        className="container-shell relative z-30 flex flex-wrap items-center justify-between gap-3 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="font-display text-base font-semibold text-white sm:text-lg">
            {projectName}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#C7F36B]">
            {active.label}
          </span>
          <span className="font-mono text-xs text-white/60">
            {String(activeIndex + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
          </span>
        </div>

        {/* Zoom Controls + Close */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyScale(scale - 0.35)}
            disabled={scale <= MIN_SCALE}
            aria-label="Zoom out"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut size={15} />
          </button>
          <span className="min-w-[3.2rem] text-center font-mono text-xs tabular-nums text-white/80">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => applyScale(scale + 0.35)}
            disabled={scale >= MAX_SCALE}
            aria-label="Zoom in"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn size={15} />
          </button>
          {scale > 1 ? (
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <RotateCcw size={14} />
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close preview"
            className="ml-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-white/40 hover:bg-white/20 sm:h-10 sm:w-10"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Image Stage with Wheel Zoom, Drag Pan & Prev/Next */}
      <div
        className="container-shell relative my-2 flex flex-1 items-center justify-center overflow-hidden rounded-2xl p-2 sm:my-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
        onWheel={onWheel}
      >
        <button
          type="button"
          onClick={() => handleSelect(prevIndex)}
          aria-label="Previous screenshot"
          className="absolute left-1 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:scale-105 hover:border-[#C7F36B] hover:text-[#C7F36B] sm:left-3"
        >
          <ChevronLeft size={22} />
        </button>

        <img
          src={active.src}
          alt={active.alt}
          draggable={false}
          onDoubleClick={onDoubleClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: dragging ? 'none' : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={cn(
            'max-h-[72vh] max-w-full select-none rounded-xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)]',
            scale > 1
              ? dragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in',
          )}
        />

        <button
          type="button"
          onClick={() => handleSelect(nextIndex)}
          aria-label="Next screenshot"
          className="absolute right-1 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:scale-105 hover:border-[#C7F36B] hover:text-[#C7F36B] sm:right-3"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Bottom Shot Selector */}
      <div
        className="relative z-30 mx-auto flex flex-wrap items-center justify-center gap-1.5 pt-3"
        onClick={(e) => e.stopPropagation()}
      >
        {shots.map((shot, idx) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => handleSelect(idx)}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] transition',
              activeIndex === idx
                ? 'bg-[#C7F36B] font-semibold text-[#191B1A]'
                : 'border border-white/15 bg-white/10 text-white/75 hover:bg-white/20 hover:text-white',
            )}
          >
            {shot.label}
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
