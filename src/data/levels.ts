import { LevelConfig, GiantAnimal, Obstacle, TrackPoint } from '../types';

export function createLevelConfig(levelNumber: number): LevelConfig {
  switch (levelNumber) {
    case 1:
      return createLevel1();
    case 2:
      return createLevel2();
    case 3:
      return createLevel3();
    case 4:
      return createLevel4();
    case 5:
      return createLevel5();
    case 6:
      return createLevel6();
    case 7:
      return createLevel7();
    case 8:
      return createLevel8();
    case 9:
      return createLevel9();
    case 10:
    default:
      return createLevel10();
  }
}

// LEVEL 1: GIANT JUNGLE
function createLevel1(): LevelConfig {
  const trackLength = 4800;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 530, width: 300, type: 'ground' },
    { x: 500, y: 540, width: 300, type: 'ground' },
    { x: 900, y: 510, width: 280, type: 'bridge' },
    { x: 1300, y: 550, width: 350, type: 'mud' }, // Mud pit slows down but passable
    { x: 1700, y: 530, width: 300, type: 'boost' }, // Speed boost pad!
    { x: 2100, y: 490, width: 320, type: 'ramp' }, // Launch ramp over the jungle
    { x: 2600, y: 540, width: 250, type: 'ground' },
    { x: 3100, y: 520, width: 300, type: 'bridge' },
    { x: 3600, y: 540, width: 300, type: 'boost' },
    { x: 4200, y: 510, width: 350, type: 'ground' },
    { x: 4800, y: 510, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'gorilla_1',
      name: 'Giant Silverback Gorilla',
      type: 'gorilla',
      x: 1950,
      y: 490,
      targetX: 1950,
      targetY: 490,
      vx: 0,
      vy: 0,
      width: 140,
      height: 140,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1800,
      patrolMaxX: 2100,
      speed: 1.6,
      attackCooldown: 0,
      attackRange: 150,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 200,
      color: '#2A2A2A',
      secondaryColor: '#6B7280',
      scale: 1.2,
    },
    {
      id: 'gorilla_2',
      name: 'Giant Forest Ape',
      type: 'gorilla',
      x: 3400,
      y: 510,
      targetX: 3400,
      targetY: 510,
      vx: 0,
      vy: 0,
      width: 120,
      height: 120,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 3250,
      patrolMaxX: 3550,
      speed: 1.4,
      attackCooldown: 0,
      attackRange: 130,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 300,
      color: '#3B2F2F',
      secondaryColor: '#8D6E63',
      scale: 1.1,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'log_1',
      type: 'rolling_log',
      x: 800,
      y: 480,
      vx: -1.2,
      vy: 0,
      width: 50,
      height: 25,
      rotation: 0,
      vRot: -0.05,
      active: true,
      timer: 0,
    },
    {
      id: 'falling_rock_1',
      type: 'falling_rock',
      x: 2150,
      y: -100,
      vx: 0,
      vy: 4,
      width: 45,
      height: 45,
      rotation: 0,
      vRot: 0.08,
      active: true,
      timer: 120,
      resetY: -100,
    },
    {
      id: 'branch_1',
      type: 'falling_branch',
      x: 3000,
      y: 490,
      vx: 0,
      vy: 0,
      width: 80,
      height: 20,
      rotation: 0.1,
      vRot: 0,
      active: true,
      timer: 0,
    },
  ];

  return {
    id: 1,
    name: 'GIANT JUNGLE',
    subtitle: 'The Primordial Canopy & The Mighty Silverback',
    theme: 'jungle',
    trackLength,
    description: 'Avoid rolling logs, muddy swamps, and the ground-pounding Silverback Gorilla!',
    bgGradient: ['#1B4332', '#2D6A4F', '#74C69D'],
    groundColor: '#40916C',
    groundDetailColor: '#2D6A4F',
    trackTheme: 'jungle',
    musicStyle: 'jungle',
    ambientSound: 'jungle_birds',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'canopy_shortcut',
        entryX: 2100,
        exitX: 2600,
        dangerLevel: 'medium',
        points: [
          { x: 2150, y: 380, width: 140, type: 'ground', pathType: 'shortcut_1' },
          { x: 2350, y: 350, width: 140, type: 'boost', pathType: 'shortcut_1' },
          { x: 2550, y: 400, width: 140, type: 'ground', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'gorilla_smash_event',
        name: 'Gorilla Ground Smash',
        triggerX: 1850,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.triggerScreenShake(12, 45);
          engine.triggerSlowMo(0.7, 40);
          engine.spawnShockwave(1900, 530, 220);
        },
      },
    ],
    weather: 'fog',
    eliminationFloorY: 760,
  };
}

// LEVEL 2: SAVANNAH STAMPEDE
function createLevel2(): LevelConfig {
  const trackLength = 5000;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 540, width: 300, type: 'ground' },
    { x: 600, y: 530, width: 320, type: 'ground' },
    { x: 1200, y: 550, width: 300, type: 'ground' },
    { x: 1700, y: 510, width: 280, type: 'ramp' },
    { x: 2200, y: 540, width: 350, type: 'ground' },
    { x: 2800, y: 560, width: 300, type: 'mud' },
    { x: 3400, y: 520, width: 320, type: 'ground' },
    { x: 4000, y: 500, width: 300, type: 'boost' },
    { x: 4600, y: 530, width: 300, type: 'ground' },
    { x: 5000, y: 530, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'elephant_1',
      name: 'Giant Savannah Elephant',
      type: 'elephant',
      x: 1300,
      y: 470,
      targetX: 1300,
      targetY: 470,
      vx: 0,
      vy: 0,
      width: 170,
      height: 150,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1000,
      patrolMaxX: 1600,
      speed: 1.4,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 180,
      color: '#5A626A',
      secondaryColor: '#E2E8F0',
      scale: 1.3,
    },
    {
      id: 'rhino_1',
      name: 'Armored Colossal Rhino',
      type: 'rhino',
      x: 3200,
      y: 490,
      targetX: 3200,
      targetY: 490,
      vx: 0,
      vy: 0,
      width: 140,
      height: 110,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 2900,
      patrolMaxX: 3500,
      speed: 2.5,
      attackCooldown: 0,
      attackRange: 140,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 240,
      color: '#4A5568',
      secondaryColor: '#CBD5E0',
      scale: 1.2,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'savannah_rock_1',
      type: 'rolling_log',
      x: 1800,
      y: 480,
      vx: -1.5,
      vy: 0,
      width: 45,
      height: 45,
      rotation: 0,
      vRot: -0.06,
      active: true,
      timer: 0,
    },
  ];

  return {
    id: 2,
    name: 'SAVANNAH STAMPEDE',
    subtitle: 'The Great Migration & The Colossal Rhino Herd',
    theme: 'savannah',
    trackLength,
    description: 'Watch out for charging elephants, angry rhinos, and sudden crossing herds!',
    bgGradient: ['#78350F', '#B45309', '#FDE68A'],
    groundColor: '#D97706',
    groundDetailColor: '#92400E',
    trackTheme: 'savannah',
    musicStyle: 'savannah',
    ambientSound: 'savannah_wind',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'acacia_ridge',
        entryX: 1600,
        exitX: 2100,
        dangerLevel: 'high',
        points: [
          { x: 1700, y: 400, width: 130, type: 'ground', pathType: 'shortcut_1' },
          { x: 1900, y: 380, width: 130, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'stampede_crossing',
        name: 'Wildebeest Stampede',
        triggerX: 2600,
        triggered: false,
        duration: 120,
        timer: 0,
        action: (engine) => {
          engine.triggerStampedeEvent(2600, 3100);
        },
      },
    ],
    weather: 'dust',
    eliminationFloorY: 760,
  };
}

// LEVEL 3: OCEAN MONSTER
function createLevel3(): LevelConfig {
  const trackLength = 5200;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 530, width: 300, type: 'ground' },
    { x: 600, y: 540, width: 280, type: 'bridge' },
    { x: 1100, y: 560, width: 320, type: 'water' }, // Water section
    { x: 1600, y: 520, width: 260, type: 'bridge' },
    { x: 2100, y: 550, width: 300, type: 'ground' },
    { x: 2600, y: 570, width: 340, type: 'water' },
    { x: 3200, y: 510, width: 280, type: 'ramp' },
    { x: 3800, y: 540, width: 300, type: 'bridge' },
    { x: 4400, y: 520, width: 300, type: 'ground' },
    { x: 5200, y: 520, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'shark_1',
      name: 'Megalodon Shark',
      type: 'shark',
      x: 1300,
      y: 570,
      targetX: 1300,
      targetY: 570,
      vx: 0,
      vy: 0,
      width: 180,
      height: 90,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 900,
      patrolMaxX: 1600,
      speed: 3.2,
      attackCooldown: 0,
      attackRange: 180,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 150,
      color: '#1E3A8A',
      secondaryColor: '#93C5FD',
      scale: 1.4,
      isSubmerged: true,
    },
    {
      id: 'tentacle_1',
      name: 'Kraken Tentacles',
      type: 'tentacle',
      x: 2800,
      y: 530,
      targetX: 2800,
      targetY: 530,
      vx: 0,
      vy: 0,
      width: 100,
      height: 160,
      facingLeft: false,
      state: 'ATTACK',
      stateTimer: 0,
      patrolMinX: 2600,
      patrolMaxX: 3000,
      speed: 1.0,
      attackCooldown: 0,
      attackRange: 150,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 200,
      color: '#831843',
      secondaryColor: '#F472B6',
      scale: 1.3,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'wave_1',
      type: 'water_wave',
      x: 1000,
      y: 540,
      vx: 4.5,
      vy: 0,
      width: 120,
      height: 70,
      rotation: 0,
      vRot: 0,
      active: true,
      timer: 0,
    },
  ];

  return {
    id: 3,
    name: 'OCEAN MONSTER',
    subtitle: 'The Megalodon Shallows & The Tidal Surge',
    theme: 'ocean',
    trackLength,
    description: 'Ride floating docks across shark-infested waters and beware of tidal waves!',
    bgGradient: ['#0C4A6E', '#0284C7', '#7DD3FC'],
    groundColor: '#FBBF24', // Sand
    groundDetailColor: '#0369A1',
    trackTheme: 'ocean',
    musicStyle: 'ocean',
    ambientSound: 'ocean_waves',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'coral_arch',
        entryX: 2500,
        exitX: 3100,
        dangerLevel: 'high',
        points: [
          { x: 2650, y: 430, width: 140, type: 'bridge', pathType: 'shortcut_1' },
          { x: 2900, y: 410, width: 140, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'tidal_surge',
        name: 'Giant Tidal Wave',
        triggerX: 1500,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.spawnTidalWave(1400);
        },
      },
    ],
    weather: 'waves',
    eliminationFloorY: 780,
  };
}

// LEVEL 4: DINOSAUR VALLEY
function createLevel4(): LevelConfig {
  const trackLength = 5400;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 550, width: 300, type: 'ground' },
    { x: 700, y: 530, width: 320, type: 'ground' },
    { x: 1300, y: 490, width: 280, type: 'ramp' },
    { x: 1900, y: 540, width: 320, type: 'ground' },
    { x: 2500, y: 520, width: 300, type: 'ground' },
    { x: 3100, y: 480, width: 260, type: 'bridge' },
    { x: 3700, y: 530, width: 300, type: 'ground' },
    { x: 4300, y: 510, width: 320, type: 'ground' },
    { x: 4900, y: 500, width: 300, type: 'boost' },
    { x: 5400, y: 500, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'trex_1',
      name: 'Apex Tyrannosaurus',
      type: 'trex',
      x: 2000,
      y: 460,
      targetX: 2000,
      targetY: 460,
      vx: 0,
      vy: 0,
      width: 190,
      height: 160,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1700,
      patrolMaxX: 2400,
      speed: 2.8,
      attackCooldown: 0,
      attackRange: 170,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 140,
      color: '#7F1D1D',
      secondaryColor: '#F87171',
      scale: 1.4,
    },
    {
      id: 'triceratops_1',
      name: 'Titan Triceratops',
      type: 'triceratops',
      x: 3900,
      y: 480,
      targetX: 3900,
      targetY: 480,
      vx: 0,
      vy: 0,
      width: 160,
      height: 120,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 3600,
      patrolMaxX: 4200,
      speed: 2.0,
      attackCooldown: 0,
      attackRange: 150,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 200,
      color: '#365314',
      secondaryColor: '#A3E635',
      scale: 1.3,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'falling_fossil',
      type: 'falling_rock',
      x: 2300,
      y: -80,
      vx: 0,
      vy: 4.5,
      width: 50,
      height: 50,
      rotation: 0,
      vRot: 0.05,
      active: true,
      timer: 100,
      resetY: -80,
    },
  ];

  return {
    id: 4,
    name: 'DINOSAUR VALLEY',
    subtitle: 'The Volcanic Crater & The Apex Hunter',
    theme: 'dinosaur',
    trackLength,
    description: 'Survive the wrath of the giant Tyrannosaurus and leap over volcanic rifts!',
    bgGradient: ['#450A0A', '#7F1D1D', '#F97316'],
    groundColor: '#78350F',
    groundDetailColor: '#451A03',
    trackTheme: 'dinosaur',
    musicStyle: 'dinosaur',
    ambientSound: 'dino_growl',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'pterodactyl_nest',
        entryX: 1800,
        exitX: 2400,
        dangerLevel: 'extreme',
        points: [
          { x: 1950, y: 360, width: 130, type: 'ground', pathType: 'shortcut_1' },
          { x: 2150, y: 340, width: 130, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'trex_charge',
        name: 'T-Rex Charge Alert',
        triggerX: 1900,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.triggerDinoCharge('trex_1');
        },
      },
    ],
    weather: 'ash',
    eliminationFloorY: 760,
  };
}

// LEVEL 5: ARCTIC ICE SURVIVAL
function createLevel5(): LevelConfig {
  const trackLength = 5400;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 540, width: 300, type: 'ground' },
    { x: 600, y: 530, width: 320, type: 'ice', friction: 0.005 },
    { x: 1200, y: 560, width: 280, type: 'cracking_ice' },
    { x: 1800, y: 510, width: 300, type: 'ice', friction: 0.005 },
    { x: 2400, y: 550, width: 340, type: 'water' },
    { x: 3000, y: 520, width: 280, type: 'cracking_ice' },
    { x: 3600, y: 500, width: 300, type: 'ice' },
    { x: 4200, y: 530, width: 320, type: 'ground' },
    { x: 4800, y: 510, width: 300, type: 'boost' },
    { x: 5400, y: 510, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'polar_bear_1',
      name: 'Colossal Polar Bear',
      type: 'polar_bear',
      x: 1800,
      y: 470,
      targetX: 1800,
      targetY: 470,
      vx: 0,
      vy: 0,
      width: 160,
      height: 130,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1500,
      patrolMaxX: 2100,
      speed: 2.2,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 190,
      color: '#E2E8F0',
      secondaryColor: '#94A3B8',
      scale: 1.3,
    },
    {
      id: 'orca_1',
      name: 'Giant Arctic Orca',
      type: 'orca',
      x: 2600,
      y: 560,
      targetX: 2600,
      targetY: 560,
      vx: 0,
      vy: 0,
      width: 170,
      height: 80,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 2300,
      patrolMaxX: 2800,
      speed: 3.5,
      attackCooldown: 0,
      attackRange: 170,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 160,
      color: '#0F172A',
      secondaryColor: '#FFFFFF',
      scale: 1.35,
      isSubmerged: true,
    },
  ];

  const obstacles: Obstacle[] = [];

  return {
    id: 5,
    name: 'ARCTIC ICE SURVIVAL',
    subtitle: 'The Glacial Chasm & The Ice Breakers',
    theme: 'arctic',
    trackLength,
    description: 'Friction drops on slick ice platforms! Beware of cracking ice sheets and leaping orcas.',
    bgGradient: ['#0F172A', '#1E293B', '#BAE6FD'],
    groundColor: '#E0F2FE',
    groundDetailColor: '#7DD3FC',
    trackTheme: 'arctic',
    musicStyle: 'arctic',
    ambientSound: 'arctic_wind',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'glacier_jump',
        entryX: 2200,
        exitX: 2800,
        dangerLevel: 'extreme',
        points: [
          { x: 2350, y: 400, width: 120, type: 'ice', pathType: 'shortcut_1' },
          { x: 2550, y: 380, width: 120, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'blizzard_gust',
        name: 'Glacial Wind Blast',
        triggerX: 2000,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.triggerWindGust(-1.5);
        },
      },
    ],
    weather: 'snow',
    eliminationFloorY: 760,
  };
}

// LEVEL 6: GIANT INSECT FOREST
function createLevel6(): LevelConfig {
  const trackLength = 5200;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 540, width: 300, type: 'ground' },
    { x: 600, y: 520, width: 320, type: 'ground' },
    { x: 1200, y: 550, width: 280, type: 'mud' }, // Mushroom sticky spore
    { x: 1800, y: 490, width: 300, type: 'ramp' },
    { x: 2400, y: 540, width: 320, type: 'ground' },
    { x: 3000, y: 510, width: 280, type: 'bridge' },
    { x: 3600, y: 530, width: 300, type: 'ground' },
    { x: 4200, y: 500, width: 320, type: 'ground' },
    { x: 4800, y: 520, width: 300, type: 'boost' },
    { x: 5200, y: 520, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'spider_1',
      name: 'Giant Brood Spider',
      type: 'spider',
      x: 1600,
      y: 470,
      targetX: 1600,
      targetY: 470,
      vx: 0,
      vy: 0,
      width: 150,
      height: 110,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1300,
      patrolMaxX: 1900,
      speed: 2.6,
      attackCooldown: 0,
      attackRange: 150,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 180,
      color: '#4C1D95',
      secondaryColor: '#A78BFA',
      scale: 1.25,
    },
    {
      id: 'mantis_1',
      name: 'Colossal Praying Mantis',
      type: 'mantis',
      x: 3500,
      y: 460,
      targetX: 3500,
      targetY: 460,
      vx: 0,
      vy: 0,
      width: 160,
      height: 150,
      facingLeft: true,
      state: 'ATTACK',
      stateTimer: 0,
      patrolMinX: 3300,
      patrolMaxX: 3800,
      speed: 2.2,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 210,
      color: '#15803D',
      secondaryColor: '#86EFAC',
      scale: 1.3,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'spider_web_1',
      type: 'spider_web',
      x: 1500,
      y: 510,
      vx: 0,
      vy: 0,
      width: 90,
      height: 50,
      rotation: 0,
      vRot: 0,
      active: true,
      timer: 0,
    },
  ];

  return {
    id: 6,
    name: 'GIANT INSECT FOREST',
    subtitle: 'The Microcosm Jungle & The Mantis Strike',
    theme: 'insect',
    trackLength,
    description: 'Enormous mushrooms and blade grass! Avoid sticky spider webs and the razor-sharp mantis.',
    bgGradient: ['#312E81', '#4338CA', '#C084FC'],
    groundColor: '#065F46',
    groundDetailColor: '#047857',
    trackTheme: 'insect',
    musicStyle: 'insect',
    ambientSound: 'insect_chirp',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'mushroom_bounce',
        entryX: 2200,
        exitX: 2700,
        dangerLevel: 'high',
        points: [
          { x: 2350, y: 390, width: 130, type: 'boost', pathType: 'shortcut_1' },
          { x: 2550, y: 370, width: 130, type: 'ground', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'beetle_boulder',
        name: 'Giant Dung Beetle Roll',
        triggerX: 2800,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.spawnBeetleRoll(3000);
        },
      },
    ],
    weather: 'spores',
    eliminationFloorY: 760,
  };
}

// LEVEL 7: GIANT WATERFALL CANYON
function createLevel7(): LevelConfig {
  const trackLength = 5400;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 530, width: 300, type: 'ground' },
    { x: 600, y: 510, width: 300, type: 'bridge' },
    { x: 1200, y: 550, width: 350, type: 'water' }, // Rapid current
    { x: 1800, y: 480, width: 280, type: 'ramp' },
    { x: 2400, y: 540, width: 320, type: 'bridge' },
    { x: 3000, y: 560, width: 340, type: 'water' },
    { x: 3600, y: 500, width: 300, type: 'ground' },
    { x: 4200, y: 520, width: 320, type: 'bridge' },
    { x: 4800, y: 490, width: 300, type: 'boost' },
    { x: 5400, y: 490, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'crocodile_1',
      name: 'Giant Prehistoric Crocodile',
      type: 'crocodile',
      x: 1400,
      y: 560,
      targetX: 1400,
      targetY: 560,
      vx: 0,
      vy: 0,
      width: 190,
      height: 80,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1000,
      patrolMaxX: 1700,
      speed: 3.0,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 170,
      color: '#14532D',
      secondaryColor: '#4ADE80',
      scale: 1.35,
    },
    {
      id: 'frog_1',
      name: 'Colossal Poison Frog',
      type: 'frog',
      x: 3200,
      y: 520,
      targetX: 3200,
      targetY: 520,
      vx: 0,
      vy: 0,
      width: 140,
      height: 120,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 2900,
      patrolMaxX: 3500,
      speed: 2.2,
      attackCooldown: 0,
      attackRange: 150,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 190,
      color: '#EA580C',
      secondaryColor: '#38BDF8',
      scale: 1.2,
    },
  ];

  const obstacles: Obstacle[] = [];

  return {
    id: 7,
    name: 'GIANT WATERFALL CANYON',
    subtitle: 'The Rainbow Chasm & The River Rapids',
    theme: 'canyon',
    trackLength,
    description: 'Fast water currents push countryballs across dizzying bridges! Beware of snapping river crocodiles.',
    bgGradient: ['#042F2E', '#0D9488', '#99F6E4'],
    groundColor: '#78350F',
    groundDetailColor: '#0E7490',
    trackTheme: 'canyon',
    musicStyle: 'canyon',
    ambientSound: 'waterfall_roar',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'waterfall_slide',
        entryX: 1100,
        exitX: 1700,
        dangerLevel: 'high',
        points: [
          { x: 1250, y: 440, width: 140, type: 'water', pathType: 'shortcut_1' },
          { x: 1500, y: 420, width: 140, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'water_surge',
        name: 'Rapid Surge',
        triggerX: 2800,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.triggerWaterSurge(2700, 3300);
        },
      },
    ],
    weather: 'mist',
    eliminationFloorY: 780,
  };
}

// LEVEL 8: GIANT DESERT CREATURES
function createLevel8(): LevelConfig {
  const trackLength = 5500;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 550, width: 300, type: 'ground' },
    { x: 700, y: 530, width: 320, type: 'ground' },
    { x: 1300, y: 560, width: 300, type: 'quicksand' }, // Sinking quicksand
    { x: 1900, y: 490, width: 280, type: 'ramp' },
    { x: 2500, y: 540, width: 320, type: 'ground' },
    { x: 3100, y: 560, width: 300, type: 'quicksand' },
    { x: 3700, y: 510, width: 280, type: 'bridge' },
    { x: 4300, y: 530, width: 320, type: 'ground' },
    { x: 4900, y: 500, width: 300, type: 'boost' },
    { x: 5500, y: 500, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'scorpion_1',
      name: 'Giant Emperor Scorpion',
      type: 'scorpion',
      x: 1600,
      y: 470,
      targetX: 1600,
      targetY: 470,
      vx: 0,
      vy: 0,
      width: 170,
      height: 130,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1300,
      patrolMaxX: 2000,
      speed: 2.4,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 180,
      color: '#1C1917',
      secondaryColor: '#EAB308',
      scale: 1.35,
    },
    {
      id: 'serpent_1',
      name: 'Colossal Dune Serpent',
      type: 'serpent',
      x: 3400,
      y: 490,
      targetX: 3400,
      targetY: 490,
      vx: 0,
      vy: 0,
      width: 190,
      height: 100,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 3100,
      patrolMaxX: 3800,
      speed: 3.0,
      attackCooldown: 0,
      attackRange: 170,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 160,
      color: '#B45309',
      secondaryColor: '#FEF08A',
      scale: 1.4,
    },
  ];

  const obstacles: Obstacle[] = [];

  return {
    id: 8,
    name: 'GIANT DESERT CREATURES',
    subtitle: 'The Shifting Dunes & The Emperor Scorpion',
    theme: 'desert',
    trackLength,
    description: 'Blinding sandstorms and sinking quicksand! Outrun the giant emperor scorpion and burrowing dune serpent.',
    bgGradient: ['#78350F', '#D97706', '#FEF3C7'],
    groundColor: '#F59E0B',
    groundDetailColor: '#B45309',
    trackTheme: 'desert',
    musicStyle: 'desert',
    ambientSound: 'desert_wind',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'temple_rooftop',
        entryX: 2300,
        exitX: 2900,
        dangerLevel: 'high',
        points: [
          { x: 2450, y: 390, width: 140, type: 'ground', pathType: 'shortcut_1' },
          { x: 2700, y: 370, width: 140, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'sandstorm_event',
        name: 'Blinding Sandstorm',
        triggerX: 2000,
        triggered: false,
        duration: 120,
        timer: 0,
        action: (engine) => {
          engine.triggerSandstorm();
        },
      },
    ],
    weather: 'sandstorm',
    eliminationFloorY: 760,
  };
}

// LEVEL 9: MONSTER CITY
function createLevel9(): LevelConfig {
  const trackLength = 5600;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 540, width: 300, type: 'ground' },
    { x: 700, y: 520, width: 320, type: 'ground' },
    { x: 1300, y: 480, width: 280, type: 'bridge' },
    { x: 1900, y: 540, width: 320, type: 'ground' },
    { x: 2500, y: 500, width: 300, type: 'ramp' },
    { x: 3100, y: 530, width: 280, type: 'bridge' },
    { x: 3700, y: 550, width: 320, type: 'ground' },
    { x: 4300, y: 490, width: 300, type: 'ground' },
    { x: 4900, y: 510, width: 320, type: 'boost' },
    { x: 5600, y: 510, width: 200, type: 'ground' },
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'kaiju_1',
      name: 'Kaiju King Ape',
      type: 'kaiju_gorilla',
      x: 1800,
      y: 440,
      targetX: 1800,
      targetY: 440,
      vx: 0,
      vy: 0,
      width: 200,
      height: 190,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1500,
      patrolMaxX: 2200,
      speed: 2.6,
      attackCooldown: 0,
      attackRange: 180,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 140,
      color: '#1E1B4B',
      secondaryColor: '#EC4899',
      scale: 1.5,
    },
    {
      id: 'megalizard_1',
      name: 'Megalizard Titan',
      type: 'megalizard',
      x: 3600,
      y: 450,
      targetX: 3600,
      targetY: 450,
      vx: 0,
      vy: 0,
      width: 210,
      height: 160,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 3200,
      patrolMaxX: 4000,
      speed: 2.8,
      attackCooldown: 0,
      attackRange: 180,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 170,
      color: '#064E3B',
      secondaryColor: '#10B981',
      scale: 1.5,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'falling_concrete',
      type: 'falling_debris',
      x: 2100,
      y: -100,
      vx: 0,
      vy: 5,
      width: 50,
      height: 40,
      rotation: 0,
      vRot: 0.08,
      active: true,
      timer: 90,
      resetY: -100,
    },
  ];

  return {
    id: 9,
    name: 'MONSTER CITY',
    subtitle: 'The Shattered Metropolis & The Kaiju Siege',
    theme: 'city',
    trackLength,
    description: 'Skyscrapers collapse as giant kaiju monsters rampages through neon highway overpasses!',
    bgGradient: ['#020617', '#0F172A', '#38BDF8'],
    groundColor: '#334155',
    groundDetailColor: '#64748B',
    trackTheme: 'city',
    musicStyle: 'city',
    ambientSound: 'city_alarms',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'subway_express',
        entryX: 1700,
        exitX: 2300,
        dangerLevel: 'extreme',
        points: [
          { x: 1850, y: 400, width: 140, type: 'ground', pathType: 'shortcut_1' },
          { x: 2100, y: 380, width: 140, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    events: [
      {
        id: 'skyscraper_collapse',
        name: 'Building Collapse',
        triggerX: 1900,
        triggered: false,
        duration: 90,
        timer: 0,
        action: (engine) => {
          engine.triggerScreenShake(15, 60);
          engine.triggerBuildingCollapse(2000);
        },
      },
    ],
    obstacles,
    weather: 'rain',
    eliminationFloorY: 760,
  };
}

// LEVEL 10: ULTIMATE ANIMAL KINGDOM (THE CHAMPIONSHIP FINALE)
function createLevel10(): LevelConfig {
  const trackLength = 6800;
  const checkpoints: TrackPoint[] = [
    { x: 100, y: 540, width: 320, type: 'ground' },
    // Section 1: Jungle Gorilla
    { x: 700, y: 520, width: 300, type: 'bridge' },
    { x: 1300, y: 550, width: 320, type: 'ground' },
    // Section 2: Waterfall Rapids
    { x: 2000, y: 560, width: 340, type: 'water' },
    { x: 2600, y: 500, width: 280, type: 'ramp' },
    // Section 3: Prehistoric Volcano
    { x: 3300, y: 530, width: 320, type: 'ground' },
    { x: 4000, y: 480, width: 300, type: 'ramp' },
    // Section 4: Arctic Ice Chasm
    { x: 4700, y: 520, width: 300, type: 'ice' },
    { x: 5400, y: 540, width: 320, type: 'cracking_ice' },
    // Section 5: Ancient Titan Arena & Final Mega Ramp
    { x: 6100, y: 460, width: 280, type: 'boost' },
    { x: 6800, y: 480, width: 300, type: 'ground' }, // Championship Arch
  ];

  const animals: GiantAnimal[] = [
    {
      id: 'kingdom_gorilla',
      name: 'Titan Gorilla King',
      type: 'gorilla',
      x: 1100,
      y: 470,
      targetX: 1100,
      targetY: 470,
      vx: 0,
      vy: 0,
      width: 160,
      height: 150,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 900,
      patrolMaxX: 1400,
      speed: 2.2,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 180,
      color: '#1E293B',
      secondaryColor: '#94A3B8',
      scale: 1.3,
    },
    {
      id: 'kingdom_croc',
      name: 'Abyssal Crocodile',
      type: 'crocodile',
      x: 2100,
      y: 560,
      targetX: 2100,
      targetY: 560,
      vx: 0,
      vy: 0,
      width: 190,
      height: 80,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 1800,
      patrolMaxX: 2300,
      speed: 3.0,
      attackCooldown: 0,
      attackRange: 160,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 190,
      color: '#064E3B',
      secondaryColor: '#10B981',
      scale: 1.35,
    },
    {
      id: 'kingdom_dino',
      name: 'Grand Apex Dragon-Rex',
      type: 'trex',
      x: 3500,
      y: 450,
      targetX: 3500,
      targetY: 450,
      vx: 0,
      vy: 0,
      width: 200,
      height: 170,
      facingLeft: true,
      state: 'PATROL',
      stateTimer: 0,
      patrolMinX: 3200,
      patrolMaxX: 3800,
      speed: 2.8,
      attackCooldown: 0,
      attackRange: 180,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 150,
      color: '#831843',
      secondaryColor: '#F472B6',
      scale: 1.45,
    },
    {
      id: 'kingdom_titan',
      name: 'The Ultimate Titan Sovereign',
      type: 'titan_beast',
      x: 5800,
      y: 400,
      targetX: 5800,
      targetY: 400,
      vx: 0,
      vy: 0,
      width: 230,
      height: 200,
      facingLeft: true,
      state: 'ATTACK',
      stateTimer: 0,
      patrolMinX: 5500,
      patrolMaxX: 6200,
      speed: 3.2,
      attackCooldown: 0,
      attackRange: 200,
      targetBallId: null,
      animationFrame: 0,
      animTimer: 0,
      attackAnim: 0,
      roarTimer: 120,
      color: '#581C87',
      secondaryColor: '#FACC15',
      scale: 1.6,
    },
  ];

  const obstacles: Obstacle[] = [
    {
      id: 'final_beam_1',
      type: 'rotating_beam',
      x: 4200,
      y: 440,
      vx: 0,
      vy: 0,
      width: 140,
      height: 20,
      rotation: 0,
      vRot: 0.04,
      active: true,
      timer: 0,
    },
  ];

  return {
    id: 10,
    name: 'ULTIMATE ANIMAL KINGDOM',
    subtitle: 'The Grand Championship Gauntlet & The Sovereign Titan',
    theme: 'kingdom',
    trackLength,
    description: 'The 6-stage mega gauntlet! Only the greatest countryball will cross the finish line as the Champion!',
    bgGradient: ['#3B0764', '#6B21A8', '#F59E0B'],
    groundColor: '#7E22CE',
    groundDetailColor: '#D97706',
    trackTheme: 'kingdom',
    musicStyle: 'kingdom',
    ambientSound: 'dramatic_orchestra',
    animals,
    checkpoints,
    shortcuts: [
      {
        id: 'sky_citadel_bridge',
        entryX: 4300,
        exitX: 5000,
        dangerLevel: 'extreme',
        points: [
          { x: 4500, y: 350, width: 140, type: 'bridge', pathType: 'shortcut_1' },
          { x: 4800, y: 330, width: 140, type: 'boost', pathType: 'shortcut_1' },
        ],
      },
    ],
    obstacles,
    events: [
      {
        id: 'titan_awakening',
        name: 'Titan Sovereign Roar',
        triggerX: 5200,
        triggered: false,
        duration: 120,
        timer: 0,
        action: (engine) => {
          engine.triggerScreenShake(20, 80);
          engine.triggerSlowMo(0.5, 60);
          engine.spawnShockwave(5800, 420, 350);
        },
      },
    ],
    weather: 'ash',
    eliminationFloorY: 780,
  };
}
