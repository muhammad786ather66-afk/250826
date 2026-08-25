export interface CountryInfo {
  id: string;
  name: string;
  code: string; // ISO 2-letter
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  flagType: 'tricolor-h' | 'tricolor-v' | 'bicolor-h' | 'bicolor-v' | 'cross' | 'custom';
  drawFlag: (ctx: CanvasRenderingContext2D, radius: number, rotX: number, rotY: number) => void;
  personality: {
    aggression: number; // 0.8 to 1.2
    shortcutTendency: number; // 0.1 to 0.9
    agility: number; // recovery and turning
    bounciness: number;
    speedMod: number; // slight variation
  };
}

export interface CountryballState {
  id: string;
  country: CountryInfo;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number; // rolling rotation angle
  rotY: number; // 3D sphere rotation Y
  rotX: number; // 3D sphere rotation X
  squashX: number;
  squashY: number;
  isGrounded: boolean;
  checkpointIndex: number;
  distanceTraveled: number;
  rank: number;
  eliminated: boolean;
  eliminationReason?: string;
  eliminatedAt?: number;
  eliminatedInLevel?: number;
  eliminationRank?: number;
  finished: boolean;
  finishTime?: number;
  finishPosition?: number;
  lastHitTime: number;
  chosenPath: 'main' | 'shortcut_1' | 'shortcut_2' | 'safe';
  expression: 'normal' | 'scared' | 'happy' | 'determined' | 'dizzy';
  expressionTimer: number;
  trail: { x: number; y: number; alpha: number }[];
  invulnerableTimer: number;
  stunTimer: number;
  statusEffect?: 'slipping' | 'webbed' | 'swimming' | 'boosted' | 'windblown' | null;
}

export type AnimalState = 'IDLE' | 'WALK' | 'PATROL' | 'CHASE' | 'ATTACK' | 'TURN' | 'ROAM' | 'RETURN';

export interface GiantAnimal {
  id: string;
  name: string;
  type: 'gorilla' | 'elephant' | 'rhino' | 'lion' | 'zebra' | 'shark' | 'whale' | 'tentacle' | 'trex' | 'triceratops' | 'pterodactyl' | 'polar_bear' | 'walrus' | 'orca' | 'spider' | 'beetle' | 'mantis' | 'crocodile' | 'frog' | 'eagle' | 'scorpion' | 'serpent' | 'camel' | 'kaiju_gorilla' | 'megalizard' | 'titan_beast';
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  facingLeft: boolean;
  state: AnimalState;
  stateTimer: number;
  patrolMinX: number;
  patrolMaxX: number;
  speed: number;
  attackCooldown: number;
  attackRange: number;
  targetBallId: string | null;
  animationFrame: number;
  animTimer: number;
  attackAnim: number; // 0 to 1
  roarTimer: number;
  color: string;
  secondaryColor: string;
  scale: number;
  isSubmerged?: boolean;
}

export interface TrackPoint {
  x: number;
  y: number;
  width: number;
  type?: 'ground' | 'bridge' | 'ice' | 'water' | 'mud' | 'quicksand' | 'boost' | 'ramp' | 'cracking_ice';
  friction?: number;
  pathType?: 'main' | 'shortcut_1' | 'shortcut_2' | 'safe';
  isHazard?: boolean;
}

export interface Obstacle {
  id: string;
  type: 'rolling_log' | 'falling_rock' | 'falling_branch' | 'swinging_vine' | 'spider_web' | 'moving_platform' | 'water_wave' | 'crumbling_bridge' | 'ice_spike' | 'lava_geyser' | 'sand_vortex' | 'falling_debris' | 'rotating_beam';
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  vRot: number;
  active: boolean;
  timer: number;
  resetY?: number;
  broken?: boolean;
  health?: number;
}

export interface LevelEvent {
  id: string;
  name: string;
  triggerX: number;
  triggered: boolean;
  duration: number;
  timer: number;
  action: (engine: any) => void;
}

export interface LevelConfig {
  id: number;
  name: string;
  subtitle: string;
  theme: string;
  trackLength: number;
  description: string;
  bgGradient: [string, string, string];
  groundColor: string;
  groundDetailColor: string;
  trackTheme: 'jungle' | 'savannah' | 'ocean' | 'dinosaur' | 'arctic' | 'insect' | 'canyon' | 'desert' | 'city' | 'kingdom';
  musicStyle: string;
  ambientSound: string;
  animals: GiantAnimal[];
  checkpoints: TrackPoint[];
  shortcuts: {
    id: string;
    entryX: number;
    exitX: number;
    points: TrackPoint[];
    dangerLevel: 'medium' | 'high' | 'extreme';
  }[];
  obstacles: Obstacle[];
  events: LevelEvent[];
  weather: 'none' | 'fog' | 'dust' | 'waves' | 'ash' | 'snow' | 'spores' | 'mist' | 'sandstorm' | 'rain';
  eliminationFloorY: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  shape: 'circle' | 'square' | 'leaf' | 'snowflake' | 'drop' | 'spark' | 'smoke' | 'confetti';
  rotation?: number;
  vRot?: number;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  fontSize: number;
  alpha: number;
  vy: number;
  timer: number;
}

export type CameraMode = 'auto' | 'leader' | 'pack' | 'animal';

export type GameStage = 'TITLE' | 'COUNTDOWN' | 'RACING' | 'LEVEL_RESULTS' | 'CHAMPIONSHIP_PODIUM';
