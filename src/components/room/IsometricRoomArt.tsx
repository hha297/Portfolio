import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import {
  LIGHTING_MOODS,
  ROOM_HOTSPOTS,
  type RoomObjectId,
  type RoutineState,
  type TimeOfDay,
} from './roomData';

interface IsometricRoomArtProps {
  mood: TimeOfDay;
  routine: RoutineState;
  focusedObject: RoomObjectId | null;
  onSelectObject: (id: RoomObjectId) => void;
  isMusicPlaying: boolean;
}

/** Convert 3D room coordinates (u: left-wall 0..10, v: right-wall 0..10, h: height 0..7) to 2D SVG point */
function iso(u: number, v: number, h: number): [number, number] {
  const x = 600 - u * 36 + v * 36;
  const y = 415 + (u + v) * 20.8 - h * 36;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function pts(coords: [number, number][]): string {
  return coords.map(([x, y]) => `${x},${y}`).join(' ');
}

/** Draw an isometric box from (u1..u2, v1..v2, h1..h2) */
function IsoBox({
  u1,
  u2,
  v1,
  v2,
  h1,
  h2,
  topFill,
  leftFill,
  rightFill,
  stroke = 'rgba(0,0,0,0.18)',
}: {
  u1: number;
  u2: number;
  v1: number;
  v2: number;
  h1: number;
  h2: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke?: string;
}) {
  const top = pts([iso(u1, v1, h2), iso(u2, v1, h2), iso(u2, v2, h2), iso(u1, v2, h2)]);
  const left = pts([iso(u1, v2, h2), iso(u2, v2, h2), iso(u2, v2, h1), iso(u1, v2, h1)]);
  const right = pts([iso(u2, v1, h2), iso(u2, v2, h2), iso(u2, v2, h1), iso(u2, v1, h1)]);
  return (
    <g stroke={stroke} strokeWidth={0.8} strokeLinejoin="round">
      <polygon points={left} fill={leftFill} />
      <polygon points={right} fill={rightFill} />
      <polygon points={top} fill={topFill} />
    </g>
  );
}

const ZOOM_TARGETS: Record<RoomObjectId, { scale: number; tx: number; ty: number }> = {
  workstation: { scale: 1.55, tx: -135, ty: 30 },
  bookshelf: { scale: 1.65, tx: -265, ty: -35 },
  gallery: { scale: 1.65, tx: -55, ty: 120 },
  vinyl: { scale: 1.7, tx: -195, ty: -135 },
  gaming: { scale: 1.65, tx: 195, ty: -120 },
  coffeetable: { scale: 1.7, tx: -20, ty: -145 },
  bed: { scale: 1.55, tx: 175, ty: 20 },
};

const LABEL_COORDS: Record<RoomObjectId, { x: number; y: number }> = {
  workstation: { x: 755, y: 315 },
  bookshelf: { x: 905, y: 375 },
  gallery: { x: 675, y: 210 },
  vinyl: { x: 805, y: 550 },
  gaming: { x: 385, y: 530 },
  coffeetable: { x: 610, y: 590 },
  bed: { x: 405, y: 385 },
};

export function IsometricRoomArt({
  mood,
  routine,
  focusedObject,
  onSelectObject,
  isMusicPlaying,
}: IsometricRoomArtProps) {
  const [hovered, setHovered] = useState<RoomObjectId | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const moodCfg = LIGHTING_MOODS[mood];
  const isDark = mood === 'night' || mood === 'evening';

  const cameraTransform = useMemo(() => {
    if (!focusedObject) return { scale: 1, x: 0, y: 0 };
    const z = ZOOM_TARGETS[focusedObject];
    return { scale: z.scale, x: z.tx, y: z.ty };
  }, [focusedObject]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || focusedObject) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 4, ry: nx * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const hotspotProps = (id: RoomObjectId) => ({
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered((prev) => (prev === id ? null : prev)),
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelectObject(id);
    },
    className: 'cursor-pointer transition-opacity duration-200',
    style: {
      filter: hovered === id ? 'url(#hotspotGlow)' : undefined,
    },
  });

  // Character position in SVG space depending on routine
  const charPos = useMemo(() => {
    switch (routine) {
      case 'coding':
      case 'coffee':
        return iso(2.3, 5.5, 0.9);
      case 'stretching':
        return iso(3.5, 4.7, 0);
      case 'gaming':
        return iso(7.7, 2.2, 0.55);
      case 'relaxing':
        return iso(4.1, 3.3, 0.75);
      case 'sleeping':
        return iso(2.6, 1.8, 1.1);
    }
  }, [routine]);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
    >
      <motion.div
        animate={{
          scale: cameraTransform.scale,
          x: cameraTransform.x,
          y: cameraTransform.y,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }
        }
        style={{
          transform: reducedMotion
            ? undefined
            : `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.25s ease-out',
        }}
        className="relative flex h-full w-full max-w-[1160px] items-center justify-center p-2 sm:p-6"
      >
        <svg
          viewBox="0 0 1200 880"
          className="h-full max-h-[84dvh] w-full overflow-visible drop-shadow-[0_36px_70px_rgba(0,0,0,0.65)]"
          role="img"
          aria-label="Ha's 2.5D Isometric Interactive Room"
        >
          <defs>
            {/* Soft Hotspot Highlight Glow */}
            <filter id="hotspotGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#c7f36b" floodOpacity="0.65" />
            </filter>

            {/* Soft Ambient Occlusion Blur */}
            <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="12" />
            </filter>

            {/* Sky Gradient for Window */}
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={moodCfg.skyTop} />
              <stop offset="100%" stopColor={moodCfg.skyBottom} />
            </linearGradient>

            {/* Wall Gradients */}
            <linearGradient id="leftWallGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isDark ? '#252436' : '#dcd6cb'} />
              <stop offset="100%" stopColor={isDark ? '#1a1927' : '#c7c0b3'} />
            </linearGradient>
            <linearGradient id="rightWallGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isDark ? '#2d2b40' : '#e8e2d7'} />
              <stop offset="100%" stopColor={isDark ? '#1f1e2e' : '#d2cbbd'} />
            </linearGradient>

            {/* Hardwood Floor Gradient */}
            <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isDark ? '#543c2c' : '#b88960'} />
              <stop offset="50%" stopColor={isDark ? '#4a3426' : '#a87a52'} />
              <stop offset="100%" stopColor={isDark ? '#3c291e' : '#946844'} />
            </linearGradient>

            {/* Desk Lamp Warm Cone */}
            <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffbe6b" stopOpacity={isDark ? 0.55 : 0.18} />
              <stop offset="100%" stopColor="#ffbe6b" stopOpacity="0" />
            </radialGradient>

            {/* Purple LED Glow */}
            <radialGradient id="purpleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9b7bff" stopOpacity={isDark ? 0.45 : 0.15} />
              <stop offset="100%" stopColor="#9b7bff" stopOpacity="0" />
            </radialGradient>

            {/* Window Sunlight / Moonlight Beam */}
            <linearGradient id="windowBeam" x1="0" y1="0" x2="1" y2="1">
              <stop
                offset="0%"
                stopColor={mood === 'night' ? '#818cf8' : mood === 'evening' ? '#fb923c' : '#fef3c7'}
                stopOpacity={mood === 'night' ? 0.18 : 0.28}
              />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Clip Path for Window */}
            <clipPath id="windowClip">
              <polygon
                points={pts([
                  iso(1.8, 0, 5.7),
                  iso(5.4, 0, 5.7),
                  iso(5.4, 0, 2.4),
                  iso(1.8, 0, 2.4),
                ])}
              />
            </clipPath>
          </defs>

          {/* ================================================================= */}
          {/* 1. DIORAMA PLINTH, FLOOR & WALLS                                  */}
          {/* ================================================================= */}
          <g>
            {/* Architectural Plinth Base */}
            <IsoBox
              u1={0}
              u2={10.2}
              v1={0}
              v2={10.2}
              h1={-0.65}
              h2={0}
              topFill="#22232d"
              leftFill="#14151c"
              rightFill="#191a23"
              stroke="rgba(255,255,255,0.06)"
            />

            {/* Hardwood Floor */}
            <polygon
              points={pts([iso(0, 0, 0), iso(10, 0, 0), iso(10, 10, 0), iso(0, 10, 0)])}
              fill="url(#floorGrad)"
              stroke="rgba(0,0,0,0.25)"
              strokeWidth={1}
            />

            {/* Subtle Floor Plank Lines */}
            {[1.25, 2.5, 3.75, 5, 6.25, 7.5, 8.75].map((u) => {
              const [x1, y1] = iso(u, 0, 0);
              const [x2, y2] = iso(u, 10, 0);
              return (
                <line
                  key={u}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(0,0,0,0.14)"
                  strokeWidth={1}
                />
              );
            })}

            {/* Left Wall */}
            <polygon
              points={pts([iso(0, 0, 0), iso(10, 0, 0), iso(10, 0, 7), iso(0, 0, 7)])}
              fill="url(#leftWallGrad)"
              stroke="rgba(0,0,0,0.2)"
            />
            {/* Left Wall Thickness */}
            <polygon
              points={pts([iso(10, 0, 0), iso(10, -0.35, 0), iso(10, -0.35, 7), iso(10, 0, 7)])}
              fill="#171722"
            />
            <polygon
              points={pts([iso(0, 0, 7), iso(10, 0, 7), iso(10, -0.35, 7), iso(0, -0.35, 7)])}
              fill="#353447"
            />

            {/* Right Wall */}
            <polygon
              points={pts([iso(0, 0, 0), iso(0, 10, 0), iso(0, 10, 7), iso(0, 0, 7)])}
              fill="url(#rightWallGrad)"
              stroke="rgba(0,0,0,0.2)"
            />
            {/* Right Wall Thickness */}
            <polygon
              points={pts([iso(0, 10, 0), iso(-0.35, 10, 0), iso(-0.35, 10, 7), iso(0, 10, 7)])}
              fill="#1c1c29"
            />
            <polygon
              points={pts([iso(0, 0, 7), iso(-0.35, 0, 7), iso(-0.35, 10, 7), iso(0, 10, 7)])}
              fill="#3d3c52"
            />

            {/* Woven Area Rug */}
            <polygon
              points={pts([iso(4.3, 3.8, 0.03), iso(8.5, 3.8, 0.03), iso(8.5, 7.6, 0.03), iso(4.3, 7.6, 0.03)])}
              fill={isDark ? '#272938' : '#323546'}
              stroke="rgba(241,239,232,0.18)"
              strokeWidth={1.5}
            />
            <polygon
              points={pts([iso(4.6, 4.1, 0.04), iso(8.2, 4.1, 0.04), iso(8.2, 7.3, 0.04), iso(4.6, 7.3, 0.04)])}
              fill="none"
              stroke="rgba(155,123,255,0.35)"
              strokeWidth={1.2}
            />
            <polygon
              points={pts([iso(4.8, 4.3, 0.04), iso(6.0, 4.3, 0.04), iso(6.0, 5.4, 0.04), iso(4.8, 5.4, 0.04)])}
              fill="rgba(199,243,107,0.18)"
            />
          </g>

          {/* ================================================================= */}
          {/* 2. LARGE WINDOW & CITY SKYLINE (Left Wall)                        */}
          {/* ================================================================= */}
          <g>
            {/* Outer dark frame */}
            <polygon
              points={pts([iso(1.65, 0, 5.85), iso(5.55, 0, 5.85), iso(5.55, 0, 2.25), iso(1.65, 0, 2.25)])}
              fill="#191a24"
            />
            {/* Sky & Cityscape clipped inside window */}
            <g clipPath="url(#windowClip)">
              <polygon
                points={pts([iso(1.8, 0, 5.7), iso(5.4, 0, 5.7), iso(5.4, 0, 2.4), iso(1.8, 0, 2.4)])}
                fill="url(#skyGrad)"
              />
              {/* Stars / Moon at night */}
              {mood === 'night' && (
                <g fill="#f8fafc" opacity={0.85}>
                  <circle cx={435} cy={315} r={10} fill="#fef08a" opacity={0.9} />
                  <circle cx={495} cy={270} r={1.6} />
                  <circle cx={455} cy={260} r={1.2} />
                  <circle cx={520} cy={310} r={1.5} />
                </g>
              )}
              {/* City Skyline Buildings */}
              <polygon
                points={pts([iso(2.0, 0, 3.9), iso(2.7, 0, 3.9), iso(2.7, 0, 2.4), iso(2.0, 0, 2.4)])}
                fill="#141828"
              />
              <polygon
                points={pts([iso(2.8, 0, 4.5), iso(3.6, 0, 4.5), iso(3.6, 0, 2.4), iso(2.8, 0, 2.4)])}
                fill="#191e33"
              />
              <polygon
                points={pts([iso(3.7, 0, 4.1), iso(4.5, 0, 4.1), iso(4.5, 0, 2.4), iso(3.7, 0, 2.4)])}
                fill="#121626"
              />
              <polygon
                points={pts([iso(4.6, 0, 4.7), iso(5.3, 0, 4.7), iso(5.3, 0, 2.4), iso(4.6, 0, 2.4)])}
                fill="#1b2038"
              />
              {/* Glowing City Windows */}
              {moodCfg.cityWindowGlow > 0.2 && (
                <g fill="#ffd78a" opacity={moodCfg.cityWindowGlow}>
                  <rect x={445} y={355} width={4} height={6} />
                  <rect x={455} y={368} width={4} height={6} />
                  <rect x={480} y={345} width={5} height={7} />
                  <rect x={492} y={358} width={5} height={7} />
                  <rect x={420} y={375} width={4} height={6} />
                </g>
              )}
              {/* Glass diagonal sheen */}
              <polygon
                points={pts([iso(2.2, 0, 5.7), iso(3.0, 0, 5.7), iso(2.2, 0, 2.4), iso(1.8, 0, 2.4)])}
                fill="rgba(255,255,255,0.08)"
              />
            </g>
            {/* Window Center Mullion */}
            <line
              x1={iso(3.6, 0, 5.75)[0]}
              y1={iso(3.6, 0, 5.75)[1]}
              x2={iso(3.6, 0, 2.35)[0]}
              y2={iso(3.6, 0, 2.35)[1]}
              stroke="#191a24"
              strokeWidth={4}
            />
            {/* Light beam spilling into room */}
            <polygon
              points={pts([iso(1.8, 0, 2.4), iso(5.4, 0, 2.4), iso(5.4, 4.5, 0), iso(1.8, 4.5, 0)])}
              fill="url(#windowBeam)"
              className="pointer-events-none"
            />
          </g>

          {/* ================================================================= */}
          {/* 3. CORNER MONSTERA PLANT                                          */}
          {/* ================================================================= */}
          <g>
            <IsoBox
              u1={0.35}
              u2={1.2}
              v1={0.35}
              v2={1.2}
              h1={0}
              h2={0.85}
              topFill="#5c3d2e"
              leftFill="#b8684b"
              rightFill="#9c543a"
            />
            {/* Stylized Leaves */}
            <g fill="#3a7d54" stroke="#265438" strokeWidth={0.8}>
              <ellipse cx={572} cy={368} rx={16} ry={9} transform="rotate(-25 572 368)" />
              <ellipse cx={622} cy={362} rx={17} ry={9} transform="rotate(20 622 362)" />
              <ellipse cx={596} cy={345} rx={14} ry={10} transform="rotate(-5 596 345)" />
              <ellipse cx={585} cy={384} rx={14} ry={8} transform="rotate(15 585 384)" fill="#2d6644" />
            </g>
          </g>

          {/* ================================================================= */}
          {/* 4. BED & NIGHTSTAND (Interactive: 'bed')                          */}
          {/* ================================================================= */}
          <g {...hotspotProps('bed')}>
            {/* Ambient shadow */}
            <polygon
              points={pts([iso(1.4, 0.2, 0.02), iso(5.6, 0.2, 0.02), iso(5.6, 3.6, 0.02), iso(1.4, 3.6, 0.02)])}
              fill="rgba(0,0,0,0.3)"
              filter="url(#softBlur)"
            />
            {/* Bed Platform & Headboard */}
            <IsoBox
              u1={1.5}
              u2={5.3}
              v1={0.2}
              v2={3.3}
              h1={0}
              h2={0.45}
              topFill="#7c5538"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            <IsoBox
              u1={1.5}
              u2={5.3}
              v1={0.15}
              v2={0.4}
              h1={0.45}
              h2={1.75}
              topFill="#8b6142"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            {/* Mattress */}
            <IsoBox
              u1={1.7}
              u2={5.1}
              v1={0.45}
              v2={3.15}
              h1={0.45}
              h2={0.9}
              topFill="#edeae2"
              leftFill="#cbc7be"
              rightFill="#dcd8cf"
            />
            {/* Duvet Blanket */}
            <IsoBox
              u1={1.65}
              u2={5.15}
              v1={1.35}
              v2={3.2}
              h1={0.46}
              h2={0.96}
              topFill="#d6d2e8"
              leftFill="#aba5c4"
              rightFill="#beb8d6"
            />
            {/* Purple Accent Throw */}
            <IsoBox
              u1={1.65}
              u2={5.15}
              v1={2.55}
              v2={3.22}
              h1={0.47}
              h2={0.99}
              topFill="#7b6cf6"
              leftFill="#5649c4"
              rightFill="#6759dc"
            />
            {/* Pillows */}
            <IsoBox
              u1={1.9}
              u2={3.2}
              v1={0.55}
              v2={1.25}
              h1={0.9}
              h2={1.18}
              topFill="#4b4d63"
              leftFill="#36384a"
              rightFill="#404257"
            />
            <IsoBox
              u1={3.5}
              u2={4.8}
              v1={0.55}
              v2={1.25}
              h1={0.9}
              h2={1.18}
              topFill="#4b4d63"
              leftFill="#36384a"
              rightFill="#404257"
            />

            {/* Nightstand + Warm Lamp */}
            <IsoBox
              u1={5.5}
              u2={6.5}
              v1={0.25}
              v2={1.3}
              h1={0}
              h2={0.95}
              topFill="#8b6142"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            <circle cx={iso(6.0, 0.78, 1.35)[0]} cy={iso(6.0, 0.78, 1.35)[1]} r={52} fill="url(#lampGlow)" />
            <ellipse
              cx={iso(6.0, 0.78, 1.25)[0]}
              cy={iso(6.0, 0.78, 1.25)[1]}
              rx={13}
              ry={10}
              fill="#ffdca8"
              stroke="#d4a853"
              strokeWidth={1.5}
            />
          </g>

          {/* ================================================================= */}
          {/* 5. PERSONAL GALLERY WALL (Right Wall, Interactive: 'gallery')     */}
          {/* ================================================================= */}
          <g {...hotspotProps('gallery')}>
            {/* Cleanly spaced framed posters aligned to isometric right wall */}
            {[
              { v1: 0.7, v2: 1.75, h1: 4.1, h2: 5.75, img: '/about/messi.jpg' },
              { v1: 1.95, v2: 3.0, h1: 4.25, h2: 5.75, img: '/about/fcbarcelona.jpg' },
              { v1: 3.2, v2: 4.25, h1: 4.1, h2: 5.75, img: '/about/t1.jpg' },
              { v1: 1.3, v2: 2.35, h1: 2.35, h2: 3.85, img: '/about/eminem.jpg' },
              { v1: 2.55, v2: 3.6, h1: 2.35, h2: 3.85, img: '/about/dsk.png' },
              { v1: 4.45, v2: 5.45, h1: 4.25, h2: 5.75, img: '/about/navi.jpg' },
            ].map((p, idx) => {
              const tl = iso(0.05, p.v1, p.h2);
              const tr = iso(0.05, p.v2, p.h2);
              const br = iso(0.05, p.v2, p.h1);
              const bl = iso(0.05, p.v1, p.h1);
              const w = tr[0] - tl[0];
              const h = bl[1] - tl[1];
              const skewY = (tr[1] - tl[1]) / w;
              return (
                <g key={idx}>
                  <polygon points={pts([tl, tr, br, bl])} fill="#16171f" stroke="#2c2e3d" strokeWidth={3} />
                  <g transform={`translate(${tl[0]}, ${tl[1]}) skewY(${(Math.atan(skewY) * 180) / Math.PI})`}>
                    <image
                      href={p.img}
                      x={3}
                      y={3}
                      width={Math.max(10, w - 6)}
                      height={Math.max(10, h - 6)}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>
                </g>
              );
            })}

            {/* Floating Shelf cleanly BELOW all posters */}
            <IsoBox
              u1={0}
              u2={0.48}
              v1={1.1}
              v2={3.8}
              h1={1.82}
              h2={1.96}
              topFill="#8b6142"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            {/* Mini Trophy & Collectible */}
            <IsoBox
              u1={0.1}
              u2={0.35}
              v1={1.6}
              v2={1.85}
              h1={1.96}
              h2={2.28}
              topFill="#facc15"
              leftFill="#ca8a04"
              rightFill="#eab308"
            />
            <IsoBox
              u1={0.1}
              u2={0.35}
              v1={2.9}
              v2={3.2}
              h1={1.96}
              h2={2.24}
              topFill="#9b7bff"
              leftFill="#6d28d9"
              rightFill="#7c3aed"
            />
          </g>

          {/* ================================================================= */}
          {/* 6. WORKSTATION (Desk, Dual Monitors, Chair, Lamp, Coffee)         */}
          {/* ================================================================= */}
          <g {...hotspotProps('workstation')}>
            {/* Purple LED strip & glow behind desk */}
            <circle cx={iso(0.2, 5.8, 3.0)[0]} cy={iso(0.2, 5.8, 3.0)[1]} r={115} fill="url(#purpleGlow)" />
            <line
              x1={iso(0.05, 4.1, 3.1)[0]}
              y1={iso(0.05, 4.1, 3.1)[1]}
              x2={iso(0.05, 7.6, 3.1)[0]}
              y2={iso(0.05, 7.6, 3.1)[1]}
              stroke="#9b7bff"
              strokeWidth={4}
              strokeLinecap="round"
            />

            {/* Desk Legs */}
            <IsoBox u1={0.4} u2={0.6} v1={4.0} v2={4.2} h1={0} h2={1.55} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            <IsoBox u1={1.9} u2={2.1} v1={4.0} v2={4.2} h1={0} h2={1.55} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            <IsoBox u1={0.4} u2={0.6} v1={7.4} v2={7.6} h1={0} h2={1.55} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            <IsoBox u1={1.9} u2={2.1} v1={7.4} v2={7.6} h1={0} h2={1.55} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />

            {/* Wooden Desk Top */}
            <IsoBox
              u1={0.25}
              u2={2.25}
              v1={3.85}
              v2={7.75}
              h1={1.55}
              h2={1.72}
              topFill="#946846"
              leftFill="#634229"
              rightFill="#785134"
            />

            {/* Extended Desk Mat */}
            <polygon
              points={pts([iso(0.95, 4.7, 1.73), iso(2.05, 4.7, 1.73), iso(2.05, 6.8, 1.73), iso(0.95, 6.8, 1.73)])}
              fill="#191b24"
            />

            {/* Dual Monitors (positioned cleanly on v = 4.6..7.2) */}
            <IsoBox
              u1={0.5}
              u2={0.65}
              v1={4.55}
              v2={5.85}
              h1={2.0}
              h2={3.05}
              topFill="#222530"
              leftFill="#14161e"
              rightFill="#1a1c26"
            />
            {/* Code Screen */}
            <polygon
              points={pts([iso(0.66, 4.62, 2.98), iso(0.66, 5.78, 2.98), iso(0.66, 5.78, 2.07), iso(0.66, 4.62, 2.07)])}
              fill="#11131c"
            />
            {/* Code Lines */}
            <line x1={iso(0.67, 4.75, 2.8)[0]} y1={iso(0.67, 4.75, 2.8)[1]} x2={iso(0.67, 5.3, 2.8)[0]} y2={iso(0.67, 5.3, 2.8)[1]} stroke="#c7f36b" strokeWidth={2.5} />
            <line x1={iso(0.67, 4.85, 2.6)[0]} y1={iso(0.67, 4.85, 2.6)[1]} x2={iso(0.67, 5.6, 2.6)[0]} y2={iso(0.67, 5.6, 2.6)[1]} stroke="#9b7bff" strokeWidth={2.5} />
            <line x1={iso(0.67, 4.85, 2.4)[0]} y1={iso(0.67, 4.85, 2.4)[1]} x2={iso(0.67, 5.45, 2.4)[0]} y2={iso(0.67, 5.45, 2.4)[1]} stroke="#60a5fa" strokeWidth={2.5} />

            {/* Right Monitor */}
            <IsoBox
              u1={0.5}
              u2={0.65}
              v1={6.0}
              v2={7.3}
              h1={2.0}
              h2={3.05}
              topFill="#222530"
              leftFill="#14161e"
              rightFill="#1a1c26"
            />
            <polygon
              points={pts([iso(0.66, 6.07, 2.98), iso(0.66, 7.23, 2.98), iso(0.66, 7.23, 2.07), iso(0.66, 6.07, 2.07)])}
              fill="#141724"
            />
            <line x1={iso(0.67, 6.2, 2.75)[0]} y1={iso(0.67, 6.2, 2.75)[1]} x2={iso(0.67, 7.0, 2.75)[0]} y2={iso(0.67, 7.0, 2.75)[1]} stroke="#34d399" strokeWidth={2.5} />
            <line x1={iso(0.67, 6.2, 2.5)[0]} y1={iso(0.67, 6.2, 2.5)[1]} x2={iso(0.67, 6.8, 2.5)[0]} y2={iso(0.67, 6.8, 2.5)[1]} stroke="#c7f36b" strokeWidth={2.5} />

            {/* Mechanical Keyboard & Mouse */}
            <IsoBox u1={1.25} u2={1.65} v1={5.05} v2={6.05} h1={1.73} h2={1.82} topFill="#2e3140" leftFill="#1b1d26" rightFill="#232633" />
            <IsoBox u1={1.35} u2={1.6} v1={6.3} v2={6.55} h1={1.73} h2={1.81} topFill="#2e3140" leftFill="#1b1d26" rightFill="#232633" />

            {/* Desk Lamp cleanly on the left corner (u=0.9, v=4.15, zero overlap!) */}
            <circle cx={iso(1.1, 4.25, 2.2)[0]} cy={iso(1.1, 4.25, 2.2)[1]} r={58} fill="url(#lampGlow)" />
            <IsoBox u1={0.7} u2={1.0} v1={4.0} v2={4.3} h1={1.72} h2={1.8} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            <line
              x1={iso(0.85, 4.15, 1.8)[0]}
              y1={iso(0.85, 4.15, 1.8)[1]}
              x2={iso(0.9, 4.15, 2.65)[0]}
              y2={iso(0.9, 4.15, 2.65)[1]}
              stroke="#d4a853"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <polygon
              points={pts([iso(0.85, 4.1, 2.68), iso(1.15, 4.3, 2.45), iso(0.9, 4.35, 2.42)])}
              fill="#1e2028"
              stroke="#d4a853"
              strokeWidth={1}
            />

            {/* Coffee Mug + Steam */}
            <IsoBox u1={1.45} u2={1.7} v1={7.1} v2={7.35} h1={1.72} h2={1.96} topFill="#f1efe8" leftFill="#cbc7be" rightFill="#dedad0" />
            <g className="animate-pulse" opacity={0.45} stroke="#ffffff" strokeWidth={1.6} fill="none" strokeLinecap="round">
              <path d={`M ${iso(1.57, 7.22, 2.05)[0]} ${iso(1.57, 7.22, 2.05)[1]} q -4 -8 2 -16`} />
              <path d={`M ${iso(1.57, 7.22, 2.05)[0] + 6} ${iso(1.57, 7.22, 2.05)[1] - 3} q 4 -8 -2 -16`} />
            </g>

            {/* Ergonomic Chair */}
            <IsoBox u1={2.5} u2={3.25} v1={5.3} v2={6.05} h1={0.75} h2={0.92} topFill="#3b3c4d" leftFill="#282936" rightFill="#303240" />
            <IsoBox u1={3.1} u2={3.3} v1={5.35} v2={6.0} h1={0.92} h2={1.95} topFill="#3b3c4d" leftFill="#282936" rightFill="#303240" />
          </g>

          {/* ================================================================= */}
          {/* 7. BOOKSHELF (Right Wall Far End, Interactive: 'bookshelf')       */}
          {/* ================================================================= */}
          <g {...hotspotProps('bookshelf')}>
            <IsoBox
              u1={0.25}
              u2={1.15}
              v1={8.1}
              v2={9.6}
              h1={0}
              h2={4.1}
              topFill="#785134"
              leftFill="#20222c"
              rightFill="#292c38"
            />
            {/* Shelf levels & colorful books */}
            {[0.8, 1.75, 2.7, 3.6].map((sh, sIdx) => (
              <g key={sh}>
                <IsoBox u1={0.3} u2={1.15} v1={8.15} v2={9.55} h1={sh - 0.1} h2={sh} topFill="#946846" leftFill="#5e3e27" rightFill="#6d492f" />
                {[0, 1, 2, 3].map((b) => (
                  <IsoBox
                    key={b}
                    u1={0.45}
                    u2={0.95}
                    v1={8.25 + b * 0.28}
                    v2={8.48 + b * 0.28}
                    h1={sh}
                    h2={sh + 0.55 + ((b + sIdx) % 2) * 0.12}
                    topFill={['#c7f36b', '#9b7bff', '#38bdf8', '#fb7185'][(b + sIdx) % 4]}
                    leftFill="#272936"
                    rightFill={['#a3cc52', '#7c5ce0', '#0284c7', '#e11d48'][(b + sIdx) % 4]}
                  />
                ))}
              </g>
            ))}
          </g>

          {/* ================================================================= */}
          {/* 8. VINYL & MUSIC CORNER (Front-Right, Interactive: 'vinyl')       */}
          {/* ================================================================= */}
          <g {...hotspotProps('vinyl')}>
            <IsoBox
              u1={3.4}
              u2={4.7}
              v1={8.2}
              v2={9.7}
              h1={0}
              h2={1.45}
              topFill="#8b6142"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            {/* Turntable */}
            <IsoBox u1={3.6} u2={4.4} v1={8.35} v2={9.05} h1={1.45} h2={1.58} topFill="#20222c" leftFill="#14151c" rightFill="#181a22" />
            <g
              style={{
                transformOrigin: `${iso(4.0, 8.7, 1.6)[0]}px ${iso(4.0, 8.7, 1.6)[1]}px`,
              }}
              className={isMusicPlaying ? 'animate-spin' : ''}
            >
              <ellipse cx={iso(4.0, 8.7, 1.6)[0]} cy={iso(4.0, 8.7, 1.6)[1]} rx={16} ry={10} fill="#111218" stroke="#3f4254" strokeWidth={1} />
              <ellipse cx={iso(4.0, 8.7, 1.6)[0]} cy={iso(4.0, 8.7, 1.6)[1]} rx={5} ry={3} fill="#c7f36b" />
            </g>
            {/* Studio Speaker */}
            <IsoBox u1={3.6} u2={4.3} v1={9.15} v2={9.6} h1={1.45} h2={2.25} topFill="#262836" leftFill="#161822" rightFill="#1e202c" />
          </g>

          {/* ================================================================= */}
          {/* 9. GAMING CORNER (Front-Left, Interactive: 'gaming')              */}
          {/* ================================================================= */}
          <g {...hotspotProps('gaming')}>
            {/* Media Console */}
            <IsoBox u1={6.6} u2={8.8} v1={0.3} v2={1.4} h1={0} h2={0.95} topFill="#262836" leftFill="#161822" rightFill="#1d1f2b" />
            {/* Console Tower */}
            <IsoBox u1={7.0} u2={7.5} v1={0.5} v2={0.95} h1={0.95} h2={1.65} topFill="#f1efe8" leftFill="#cbc7be" rightFill="#dedad0" />
            {/* Headphones on Stand */}
            <circle cx={iso(8.2, 0.75, 1.45)[0]} cy={iso(8.2, 0.75, 1.45)[1]} r={11} fill="none" stroke="#9b7bff" strokeWidth={3.5} />
            {/* Plush Ottoman */}
            <IsoBox u1={7.1} u2={8.5} v1={1.85} v2={3.2} h1={0} h2={0.62} topFill="#484a61" leftFill="#323447" rightFill="#3d3f54" />
            {/* Controller on Ottoman */}
            <IsoBox u1={7.65} u2={7.95} v1={2.35} v2={2.65} h1={0.62} h2={0.72} topFill="#f1efe8" leftFill="#c7f36b" rightFill="#dedad0" />
          </g>

          {/* ================================================================= */}
          {/* 10. COFFEE TABLE (Center, Interactive: 'coffeetable')             */}
          {/* ================================================================= */}
          <g {...hotspotProps('coffeetable')}>
            <IsoBox
              u1={5.6}
              u2={7.2}
              v1={5.0}
              v2={6.6}
              h1={0.45}
              h2={0.62}
              topFill="#946846"
              leftFill="#5e3e27"
              rightFill="#6d492f"
            />
            <IsoBox u1={5.8} u2={6.0} v1={5.2} v2={5.4} h1={0} h2={0.45} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            <IsoBox u1={6.8} u2={7.0} v1={6.2} v2={6.4} h1={0} h2={0.45} topFill="#1e2028" leftFill="#14151c" rightFill="#181a22" />
            {/* Lime Notebook + Smartphone */}
            <IsoBox u1={6.0} u2={6.6} v1={5.35} v2={5.85} h1={0.62} h2={0.69} topFill="#c7f36b" leftFill="#98c443" rightFill="#b0de54" />
            <IsoBox u1={6.3} u2={6.65} v1={6.05} v2={6.25} h1={0.62} h2={0.66} topFill="#191b24" leftFill="#111" rightFill="#222" />
          </g>

          {/* ================================================================= */}
          {/* 11. STYLIZED CHARACTER ("HA")                                     */}
          {/* ================================================================= */}
          <motion.g
            animate={{ x: charPos[0], y: charPos[1] }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 100, damping: 18 }
            }
            className="pointer-events-none"
          >
            {routine === 'sleeping' ? (
              /* Sleeping pose on bed */
              <g transform="translate(-14, -8)">
                <ellipse cx={14} cy={12} rx={22} ry={10} fill="#2b2d3c" />
                <circle cx={-8} cy={6} r={11} fill="#eac0a2" />
                <path d="M -19 4 Q -8 -8 2 2 Q -4 6 -16 6 Z" fill="#181920" />
              </g>
            ) : (
              /* Seated / Standing / Stretching / Gaming stylized character */
              <g transform="translate(0, -34)">
                {/* Soft ground shadow */}
                <ellipse cx={0} cy={38} rx={16} ry={6} fill="rgba(0,0,0,0.28)" />
                {/* Sneakers & Joggers */}
                <rect x={-11} y={20} width={8} height={16} rx={3} fill="#1a1b22" />
                <rect x={3} y={20} width={8} height={16} rx={3} fill="#1a1b22" />
                <rect x={-12} y={33} width={10} height={5} rx={2.5} fill="#f1efe8" />
                <rect x={2} y={33} width={10} height={5} rx={2.5} fill="#f1efe8" />
                {/* Hoodie Torso */}
                <rect x={-15} y={-8} width={30} height={30} rx={10} fill="#2b2d3c" stroke="#181922" strokeWidth={1} />
                {/* Lime Hoodie Drawstrings */}
                <line x1={-4} y1={-4} x2={-4} y2={8} stroke="#c7f36b" strokeWidth={2} strokeLinecap="round" />
                <line x1={4} y1={-4} x2={4} y2={8} stroke="#c7f36b" strokeWidth={2} strokeLinecap="round" />
                {/* Arms */}
                {routine === 'stretching' ? (
                  <>
                    <path d="M -14 -4 L -24 -26" stroke="#2b2d3c" strokeWidth={8} strokeLinecap="round" />
                    <path d="M 14 -4 L 24 -26" stroke="#2b2d3c" strokeWidth={8} strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <path d="M -14 -2 L -20 12" stroke="#2b2d3c" strokeWidth={7.5} strokeLinecap="round" />
                    <path d="M 14 -2 L 20 12" stroke="#2b2d3c" strokeWidth={7.5} strokeLinecap="round" />
                  </>
                )}
                {/* Head */}
                <circle cx={0} cy={-20} r={13.5} fill="#eac0a2" />
                {/* Hair */}
                <path d="M -14 -22 Q -12 -36 0 -36 Q 13 -36 14 -21 Q 6 -27 -2 -24 Q -9 -26 -14 -22 Z" fill="#181920" />
                {/* Eyes */}
                <circle cx={-4.5} cy={-19} r={1.8} fill="#141418" />
                <circle cx={4.5} cy={-19} r={1.8} fill="#141418" />
              </g>
            )}
          </motion.g>

          {/* ================================================================= */}
          {/* 12. FLOATING HOVER LABEL                                          */}
          {/* ================================================================= */}
          {hovered && (
            <g
              transform={`translate(${LABEL_COORDS[hovered].x}, ${LABEL_COORDS[hovered].y})`}
              className="pointer-events-none"
            >
              <rect
                x={-84}
                y={-22}
                width={168}
                height={34}
                rx={17}
                fill="rgba(18,19,28,0.92)"
                stroke="rgba(199,243,107,0.55)"
                strokeWidth={1.2}
              />
              <circle cx={-66} cy={-5} r={4} fill="#c7f36b" />
              <text
                x={8}
                y={-1}
                textAnchor="middle"
                fill="#f1efe8"
                fontSize={12}
                fontWeight={600}
                fontFamily="Bricolage Grotesque, sans-serif"
              >
                {ROOM_HOTSPOTS[hovered].label}
              </text>
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
