export type RoomObjectId =
  | 'workstation'
  | 'bookshelf'
  | 'gallery'
  | 'vinyl'
  | 'gaming'
  | 'coffeetable'
  | 'bed';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export type RoutineState =
  | 'coding'
  | 'coffee'
  | 'stretching'
  | 'gaming'
  | 'relaxing'
  | 'sleeping';

export type PanelTab = 'work' | 'about' | 'experience' | 'music' | 'play' | 'contact';

export interface RoomHotspot {
  id: RoomObjectId;
  label: string;
  subtitle: string;
  panel: PanelTab;
  /** World-space position of the floating hover label */
  labelPosition: [number, number, number];
  /** Camera position when focused */
  cameraPos: [number, number, number];
  /** OrbitControls target when focused */
  targetPos: [number, number, number];
}

export const ROOM_HOTSPOTS: Record<RoomObjectId, RoomHotspot> = {
  workstation: {
    id: 'workstation',
    label: 'Workstation',
    subtitle: 'Projects & Engineering',
    panel: 'work',
    labelPosition: [1.55, 2.35, -1.6],
    cameraPos: [4.2, 3.6, 2.2],
    targetPos: [1.45, 1.3, -1.65],
  },
  bookshelf: {
    id: 'bookshelf',
    label: 'Bookshelf',
    subtitle: 'Experience & Skills',
    panel: 'experience',
    labelPosition: [2.7, 2.85, 0.25],
    cameraPos: [-1.2, 3.2, 3.6],
    targetPos: [2.5, 1.65, 0.25],
  },
  gallery: {
    id: 'gallery',
    label: 'Gallery Wall',
    subtitle: 'About, Football & Interests',
    panel: 'about',
    labelPosition: [-0.4, 2.85, -2.75],
    cameraPos: [0.4, 3.1, 2.9],
    targetPos: [-0.35, 2.0, -2.5],
  },
  vinyl: {
    id: 'vinyl',
    label: 'Vinyl & Audio',
    subtitle: 'Room Radio · Eminem & DSK',
    panel: 'music',
    labelPosition: [2.45, 1.8, 1.95],
    cameraPos: [-1.0, 2.8, 4.6],
    targetPos: [2.35, 1.05, 1.95],
  },
  gaming: {
    id: 'gaming',
    label: 'Gaming Corner',
    subtitle: 'Esports · T1 & NAVI',
    panel: 'play',
    labelPosition: [-1.95, 1.55, 1.9],
    cameraPos: [2.4, 2.9, 5.1],
    targetPos: [-1.85, 0.75, 1.9],
  },
  coffeetable: {
    id: 'coffeetable',
    label: 'Coffee Table',
    subtitle: 'Contact & Socials',
    panel: 'contact',
    labelPosition: [0.1, 1.15, 0.95],
    cameraPos: [2.9, 3.1, 4.3],
    targetPos: [0.05, 0.55, 0.85],
  },
  bed: {
    id: 'bed',
    label: 'Relaxation Area',
    subtitle: 'Daily Routine & Mood',
    panel: 'play',
    labelPosition: [-1.8, 1.45, -1.15],
    cameraPos: [2.7, 3.3, 2.8],
    targetPos: [-1.75, 0.7, -1.2],
  },
};

export interface LightingMood {
  id: TimeOfDay;
  label: string;
  skyTop: string;
  skyBottom: string;
  bgGradient: string;
  ambientColor: string;
  ambientIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  sunColor: string;
  sunIntensity: number;
  sunPosition: [number, number, number];
  fillColor: string;
  fillIntensity: number;
  deskLampIntensity: number;
  bedsideLampIntensity: number;
  screenGlowIntensity: number;
  purpleAccentIntensity: number;
  cityWindowGlow: number;
  defaultRoutine: RoutineState;
}

export const LIGHTING_MOODS: Record<TimeOfDay, LightingMood> = {
  morning: {
    id: 'morning',
    label: 'Morning',
    skyTop: '#8ec5fc',
    skyBottom: '#fceabb',
    bgGradient: 'radial-gradient(circle at 60% 30%, #2a3446 0%, #171c26 65%, #0f1218 100%)',
    ambientColor: '#fff5e4',
    ambientIntensity: 0.55,
    hemiSky: '#cfe4ff',
    hemiGround: '#d8c5a8',
    hemiIntensity: 0.72,
    sunColor: '#ffd9a0',
    sunIntensity: 2.35,
    sunPosition: [-8, 9, 4],
    fillColor: '#9db8ff',
    fillIntensity: 0.45,
    deskLampIntensity: 0.35,
    bedsideLampIntensity: 0.25,
    screenGlowIntensity: 0.75,
    purpleAccentIntensity: 0.3,
    cityWindowGlow: 0.15,
    defaultRoutine: 'coffee',
  },
  afternoon: {
    id: 'afternoon',
    label: 'Afternoon',
    skyTop: '#5ca0f2',
    skyBottom: '#d9ecff',
    bgGradient: 'radial-gradient(circle at 55% 25%, #273244 0%, #151a24 68%, #0d1016 100%)',
    ambientColor: '#ffffff',
    ambientIntensity: 0.62,
    hemiSky: '#e4f0ff',
    hemiGround: '#cfc2b0',
    hemiIntensity: 0.85,
    sunColor: '#fff3df',
    sunIntensity: 2.55,
    sunPosition: [-6, 11, 5],
    fillColor: '#b5ceff',
    fillIntensity: 0.55,
    deskLampIntensity: 0.2,
    bedsideLampIntensity: 0.15,
    screenGlowIntensity: 0.8,
    purpleAccentIntensity: 0.35,
    cityWindowGlow: 0.1,
    defaultRoutine: 'coding',
  },
  evening: {
    id: 'evening',
    label: 'Evening',
    skyTop: '#2c1e4a',
    skyBottom: '#f28c6a',
    bgGradient: 'radial-gradient(circle at 50% 35%, #261c3a 0%, #151122 65%, #0c0a14 100%)',
    ambientColor: '#ffd4b8',
    ambientIntensity: 0.38,
    hemiSky: '#7d63b8',
    hemiGround: '#3d2a26',
    hemiIntensity: 0.5,
    sunColor: '#ff8e5c',
    sunIntensity: 1.55,
    sunPosition: [-9, 4.5, 2],
    fillColor: '#9b7bff',
    fillIntensity: 0.65,
    deskLampIntensity: 2.1,
    bedsideLampIntensity: 1.65,
    screenGlowIntensity: 1.3,
    purpleAccentIntensity: 1.35,
    cityWindowGlow: 0.72,
    defaultRoutine: 'gaming',
  },
  night: {
    id: 'night',
    label: 'Night',
    skyTop: '#0b0e1c',
    skyBottom: '#1c1836',
    bgGradient: 'radial-gradient(circle at 50% 38%, #1c1833 0%, #100e1c 62%, #08070f 100%)',
    ambientColor: '#6f74a8',
    ambientIntensity: 0.24,
    hemiSky: '#433878',
    hemiGround: '#1a1724',
    hemiIntensity: 0.34,
    sunColor: '#6d8cff',
    sunIntensity: 0.65,
    sunPosition: [-7, 7.5, 3],
    fillColor: '#8d6bff',
    fillIntensity: 0.6,
    deskLampIntensity: 2.8,
    bedsideLampIntensity: 2.1,
    screenGlowIntensity: 1.75,
    purpleAccentIntensity: 1.8,
    cityWindowGlow: 1.0,
    defaultRoutine: 'coding',
  },
};

export interface RoutineInfo {
  id: RoutineState;
  label: string;
  description: string;
}

export const ROUTINE_STATES: RoutineInfo[] = [
  { id: 'coding', label: 'Coding', description: 'Shipping full-stack features at the dual-monitor desk' },
  { id: 'coffee', label: 'Coffee Break', description: 'Fresh espresso & planning the next sprint' },
  { id: 'stretching', label: 'Stretching', description: 'Resetting posture between deep-work blocks' },
  { id: 'gaming', label: 'Gaming', description: 'Unwinding with a controller in the lounge corner' },
  { id: 'relaxing', label: 'Listening', description: 'Vibing to Eminem & DSK on vinyl' },
  { id: 'sleeping', label: 'Sleeping', description: 'Recharging for tomorrow in Helsinki' },
];

export const DEFAULT_CAMERA_POS: [number, number, number] = [8.4, 7.2, 8.6];
export const DEFAULT_CAMERA_TARGET: [number, number, number] = [0.1, 1.05, 0.0];
