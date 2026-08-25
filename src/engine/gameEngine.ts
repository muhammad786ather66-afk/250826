import {
  CountryballState,
  GameStage,
  LevelConfig,
  Particle,
  FloatingText,
  CameraMode,
  GiantAnimal,
  TrackPoint,
} from '../types';
import { COUNTRIES } from '../data/countries';
import { createLevelConfig } from '../data/levels';
import { PhysicsEngine } from './physics';
import { CountryballRenderer } from './countryballRenderer';
import { AnimalRenderer } from './animalRenderer';
import { EnvironmentRenderer } from './environmentRenderer';
import { sound } from '../audio/soundEngine';
import confetti from 'canvas-confetti';

export class GameEngine {
  public balls: CountryballState[] = [];
  public currentLevelNumber: number = 1;
  public currentLevelConfig: LevelConfig;
  public stage: GameStage = 'TITLE';
  public countdownNumber: number = 3;
  public countdownTimer: number = 60;
  public timeScale: number = 1.0;
  public simSpeedMultiplier: number = 1.0; // 1x, 1.5x, 2x
  public slowMoTimer: number = 0;
  public screenShake: number = 0;
  public particles: Particle[] = [];
  public floatingTexts: FloatingText[] = [];
  public cameraX: number = 0;
  public cameraY: number = 300;
  public targetCameraX: number = 0;
  public targetCameraY: number = 300;
  public cameraMode: CameraMode = 'auto';
  public frameCount: number = 0;
  public levelStartTime: number = 0;
  public winnersPodium: CountryballState[] = [];
  public onStateUpdate?: () => void;

  // Level transition stats
  public currentLevelEliminations: CountryballState[] = [];
  public transitionTimer: number = 0;
  public maxTransitionDuration: number = 240; // ~4 seconds

  constructor() {
    this.currentLevelConfig = createLevelConfig(1);
    this.initCountryballs();
  }

  public initCountryballs() {
    this.balls = COUNTRIES.map((country, idx) => {
      // Start in staggered grid
      const row = Math.floor(idx / 4);
      const col = idx % 4;
      return {
        id: country.id,
        country,
        x: 50 + col * 45 + Math.random() * 8,
        y: 490 - row * 20,
        vx: 0,
        vy: 0,
        radius: 18,
        angle: 0,
        rotY: 0,
        rotX: 0,
        squashX: 1,
        squashY: 1,
        isGrounded: true,
        checkpointIndex: 0,
        distanceTraveled: 0,
        rank: idx + 1,
        eliminated: false,
        finished: false,
        lastHitTime: 0,
        chosenPath: Math.random() < country.personality.shortcutTendency ? 'shortcut_1' : 'main',
        expression: 'normal',
        expressionTimer: 0,
        trail: [],
        invulnerableTimer: 0,
        stunTimer: 0,
        statusEffect: null,
      };
    });
  }

  public startSimulation(startLevel: number = 1) {
    this.currentLevelNumber = startLevel;
    this.initCountryballs();
    
    // If starting from a later level, pre-eliminate lower ranked balls
    if (startLevel > 1) {
      const targetSurvivors = Math.max(2, 20 - ((startLevel - 1) * 2));
      this.balls.forEach((ball, idx) => {
        if (idx >= targetSurvivors) {
          ball.eliminated = true;
          ball.eliminatedInLevel = Math.floor((idx - targetSurvivors) / 2) + 1;
          ball.eliminationReason = 'Eliminated in Preliminaries';
        }
      });
    }

    this.loadLevel(startLevel);
  }

  public restartSimulation() {
    this.currentLevelNumber = 1;
    this.initCountryballs();
    this.loadLevel(1);
  }

  public loadLevel(levelNum: number) {
    this.currentLevelNumber = levelNum;
    this.currentLevelConfig = createLevelConfig(levelNum);
    this.stage = 'COUNTDOWN';
    this.countdownNumber = 3;
    this.countdownTimer = 55;
    this.currentLevelEliminations = [];
    this.transitionTimer = 0;
    this.particles = [];
    this.floatingTexts = [];
    this.levelStartTime = Date.now();

    // Reset ball positions to starting platform for surviving balls
    const activeBalls = this.balls.filter((b) => !b.eliminated);
    activeBalls.forEach((ball, idx) => {
      const row = Math.floor(idx / 4);
      const col = idx % 4;
      ball.x = 50 + col * 45 + Math.random() * 8;
      ball.y = 480 - row * 20;
      ball.vx = 0;
      ball.vy = 0;
      ball.finished = false;
      ball.finishTime = undefined;
      ball.finishPosition = undefined;
      ball.checkpointIndex = 0;
      ball.distanceTraveled = 0;
      ball.expression = 'normal';
      ball.stunTimer = 0;
      ball.chosenPath = Math.random() < ball.country.personality.shortcutTendency ? 'shortcut_1' : 'main';
    });

    this.cameraX = 150;
    this.targetCameraX = 150;

    sound.startMusicForLevel(levelNum, this.currentLevelConfig.musicStyle);
    sound.playCountdown(3);
  }

  // --- Main Simulation Update (60 FPS) ---
  public update() {
    this.frameCount++;

    // Shake decay
    if (this.screenShake > 0) {
      this.screenShake *= 0.9;
      if (this.screenShake < 0.2) this.screenShake = 0;
    }

    // Slow-Mo decay
    if (this.slowMoTimer > 0) {
      this.slowMoTimer--;
      this.timeScale = 0.55;
    } else {
      this.timeScale = 1.0;
    }

    if (this.stage === 'COUNTDOWN') {
      this.updateCountdown();
      return;
    }

    if (this.stage === 'LEVEL_RESULTS') {
      this.updateLevelTransition();
      return;
    }

    if (this.stage === 'CHAMPIONSHIP_PODIUM') {
      this.updateParticles();
      return;
    }

    if (this.stage !== 'RACING') return;

    // Simulation steps with speed multiplier
    const steps = this.simSpeedMultiplier;
    for (let s = 0; s < steps; s++) {
      this.updateRacingStep();
    }

    this.updateCamera();
    this.updateParticles();
    this.updateFloatingTexts();
    this.checkLevelCompletion();
  }

  private updateCountdown() {
    this.countdownTimer--;
    if (this.countdownTimer <= 0) {
      this.countdownNumber--;
      if (this.countdownNumber > 0) {
        sound.playCountdown(this.countdownNumber);
        this.countdownTimer = 50;
      } else if (this.countdownNumber === 0) {
        sound.playCountdown(0);
        this.stage = 'RACING';
        this.levelStartTime = Date.now();
        // Initial forward impulse for all balls
        this.balls.forEach((ball) => {
          if (!ball.eliminated) {
            ball.vx = 4.5 + Math.random() * 2.5 + ball.country.personality.speedMod;
            ball.vy = -3 - Math.random() * 2;
          }
        });
      }
    }
  }

  private updateRacingStep() {
    const groundPts = this.currentLevelConfig.checkpoints;
    const activeBalls = this.balls.filter((b) => !b.eliminated);

    // 1. Update Autonomous AI & Kinematics for Countryballs
    activeBalls.forEach((ball) => {
      // AI Propulsion toward the finish line
      if (ball.isGrounded && !ball.finished) {
        const forwardDrive = (0.42 + Math.random() * 0.12) * ball.country.personality.speedMod * ball.country.personality.aggression;
        ball.vx += forwardDrive;

        // Anti-stall speed booster: ensure balls always maintain healthy forward momentum
        if (ball.vx < 4.5) {
          ball.vx += 0.45;
        }

        // Autonomous jump over hazards, animals, or gaps
        const nextPt = groundPts[Math.min(ball.checkpointIndex + 1, groundPts.length - 1)];
        if (nextPt && nextPt.y < ball.y - 18 && Math.random() < 0.14 * ball.country.personality.agility) {
          ball.vy = -7.2;
        }

        // Random micro-nudges to create overtaking & dynamic variance
        ball.vx += (Math.random() - 0.46) * 0.2;
      } else if (!ball.finished) {
        // Air control / momentum preservation
        if (ball.vx < 3.5) ball.vx += 0.18;
      }

      // Physics update
      PhysicsEngine.updateBall(ball, groundPts, this.currentLevelConfig.eliminationFloorY);

      // Checkpoint progress
      const nextCp = groundPts[ball.checkpointIndex + 1];
      if (nextCp && ball.x >= nextCp.x) {
        ball.checkpointIndex++;
      }
      ball.distanceTraveled = ball.x;

      // Finish line check
      const finishPt = groundPts[groundPts.length - 1];
      if (ball.x >= finishPt.x && !ball.finished) {
        ball.finished = true;
        ball.finishTime = Date.now() - this.levelStartTime;
        ball.finishPosition = activeBalls.filter((b) => b.finished).length;
        ball.expression = 'happy';
        this.spawnConfettiBurst(ball.x, ball.y);
        sound.playVictoryFanfare();
        this.addFloatingText('FINISHED!', ball.x, ball.y - 40, '#10B981', 16);
      }

      // Check if newly eliminated
      if (ball.eliminated && !this.currentLevelEliminations.includes(ball)) {
        this.currentLevelEliminations.push(ball);
        sound.playElimination();
        this.triggerScreenShake(8, 20);
        this.spawnEliminationParticles(ball.x, ball.y, ball.country.primaryColor);
        this.addFloatingText(`${ball.country.name} ELIMINATED!`, ball.x, Math.min(ball.y, 650), '#EF4444', 18);
      }
    });

    // 2. Inter-Ball Collisions
    for (let i = 0; i < activeBalls.length; i++) {
      for (let j = i + 1; j < activeBalls.length; j++) {
        if (PhysicsEngine.resolveBallCollision(activeBalls[i], activeBalls[j])) {
          if (Math.random() < 0.1) {
            sound.playBallCollision(Math.abs(activeBalls[i].vx - activeBalls[j].vx));
          }
        }
      }
    }

    // 3. Update Giant Animals & Collision with Balls
    this.updateAnimals(activeBalls);

    // 4. Update Obstacles
    this.updateObstacles(activeBalls);

    // 5. Update Dynamic Level Events
    this.updateEvents();

    // 6. Update Continuous Rankings
    this.updateRankings();
  }

  private updateAnimals(activeBalls: CountryballState[]) {
    this.currentLevelConfig.animals.forEach((animal) => {
      animal.animTimer++;
      if (animal.animTimer % 4 === 0) animal.animationFrame++;

      // Attack cooldown timer decrement
      if (animal.attackCooldown > 0) {
        animal.attackCooldown--;
      }
      if (animal.attackAnim > 0) {
        animal.attackAnim--;
      }

      // Roar timer
      if (animal.roarTimer > 0) {
        animal.roarTimer--;
        if (animal.roarTimer === 0) {
          sound.playAnimalRoar(animal.type);
          this.triggerScreenShake(6, 25);
          animal.roarTimer = 180 + Math.floor(Math.random() * 120);
        }
      }

      // Find closest countryball
      let nearestBall: CountryballState | null = null;
      let minDist = 9999;
      activeBalls.forEach((b) => {
        const d = Math.hypot(b.x - animal.x, b.y - animal.y);
        if (d < minDist) {
          minDist = d;
          nearestBall = b;
        }
      });

      // Animal AI State Machine (strictly bounded within patrolMinX and patrolMaxX)
      if (nearestBall && minDist < animal.attackRange + 80 && animal.attackCooldown <= 30) {
        // Chase & Attack within patrol boundaries!
        animal.state = 'ATTACK';
        animal.facingLeft = (nearestBall as CountryballState).x < animal.x;
        const moveStep = animal.facingLeft ? -animal.speed * 1.1 : animal.speed * 1.1;
        animal.x = Math.max(animal.patrolMinX, Math.min(animal.patrolMaxX, animal.x + moveStep));
      } else {
        // Patrol within bounds
        animal.state = 'PATROL';
        if (animal.facingLeft) {
          animal.x -= animal.speed;
          if (animal.x <= animal.patrolMinX) {
            animal.x = animal.patrolMinX;
            animal.facingLeft = false;
          }
        } else {
          animal.x += animal.speed;
          if (animal.x >= animal.patrolMaxX) {
            animal.x = animal.patrolMaxX;
            animal.facingLeft = true;
          }
        }
      }

      // Check collision with balls
      activeBalls.forEach((ball) => {
        const res = PhysicsEngine.resolveAnimalBallCollision(animal, ball);
        if (res.hit) {
          sound.playGroundStomp();
          this.triggerScreenShake(10, 30);
          this.triggerSlowMo(0.65, 25);
          this.spawnImpactSparks(ball.x, ball.y);
          this.addFloatingText('SMASH!', ball.x, ball.y - 30, '#F59E0B', 16);
        }
      });
    });
  }

  private updateObstacles(activeBalls: CountryballState[]) {
    this.currentLevelConfig.obstacles.forEach((obs) => {
      obs.rotation += obs.vRot;
      obs.x += obs.vx;
      obs.y += obs.vy;

      if (obs.type === 'falling_rock' || obs.type === 'falling_debris') {
        if (obs.y > 600 && obs.resetY) {
          obs.y = obs.resetY;
        }
      }

      activeBalls.forEach((ball) => {
        if (PhysicsEngine.resolveObstacleCollision(obs, ball)) {
          sound.playBounce(1.2);
        }
      });
    });
  }

  private updateEvents() {
    const leadX = this.getLeaderPositionX();
    this.currentLevelConfig.events.forEach((ev) => {
      if (!ev.triggered && leadX >= ev.triggerX) {
        ev.triggered = true;
        ev.action(this);
        this.addFloatingText(ev.name.toUpperCase(), this.cameraX, 220, '#F43F5E', 22);
      }
    });
  }

  private updateRankings() {
    // Sort all balls: finished ones first by finishPosition, then active by distanceTraveled, eliminated last
    const sorted = [...this.balls].sort((a, b) => {
      if (a.eliminated && !b.eliminated) return 1;
      if (!a.eliminated && b.eliminated) return -1;
      if (a.finished && b.finished) return (a.finishPosition || 0) - (b.finishPosition || 0);
      if (a.finished && !b.finished) return -1;
      if (!a.finished && b.finished) return 1;
      return b.distanceTraveled - a.distanceTraveled;
    });

    sorted.forEach((ball, idx) => {
      ball.rank = idx + 1;
    });
  }

  private checkLevelCompletion() {
    const activeBalls = this.balls.filter((b) => !b.eliminated);
    const finishedCount = activeBalls.filter((b) => b.finished).length;
    const leaderFinished = activeBalls.some((b) => b.finished);
    const leaderFinishTime = activeBalls.find((b) => b.finished)?.finishTime || 0;

    // --- LEVEL 10: GRAND CHAMPIONSHIP FINALE (1 WINNER) ---
    if (this.currentLevelNumber === 10) {
      const winnerFound = leaderFinished || activeBalls.length <= 1;

      if (winnerFound) {
        // Sort the finalists
        const sortedFinalists = [...activeBalls].sort((a, b) => {
          if (a.finished && !b.finished) return -1;
          if (!a.finished && b.finished) return 1;
          if (a.finished && b.finished) return (a.finishPosition || 0) - (b.finishPosition || 0);
          return b.distanceTraveled - a.distanceTraveled;
        });

        const champion = sortedFinalists[0];
        if (champion) {
          champion.finished = true;
          champion.finishPosition = 1;
        }

        const runnerUp = sortedFinalists[1] || this.balls.find((b) => b.id !== champion?.id && b.eliminatedInLevel === 10);
        if (runnerUp) {
          runnerUp.finishPosition = 2;
          runnerUp.eliminated = true;
          runnerUp.eliminatedInLevel = 10;
          runnerUp.eliminationReason = 'Runner-Up (Grand Finalist)';
        }

        // 3rd place from Level 9 semi-final
        const thirdPlace = this.balls.find((b) => b.eliminatedInLevel === 9) ||
          this.balls.filter((b) => b.id !== champion?.id && b.id !== runnerUp?.id)[0];
        if (thirdPlace) {
          thirdPlace.finishPosition = 3;
        }

        this.stage = 'CHAMPIONSHIP_PODIUM';
        this.winnersPodium = [champion, runnerUp, thirdPlace].filter(Boolean) as CountryballState[];
        sound.playVictoryFanfare();
        confetti({ particleCount: 200, spread: 120, origin: { y: 0.5 } });
      }
      return;
    }

    // --- LEVELS 1 TO 9: PROGRESSIVE TOURNAMENT CUTS ---
    const targetSurvivors = Math.max(2, 20 - (this.currentLevelNumber * 2));
    
    // Level completes if:
    // 1. All active balls finished, OR
    // 2. Active count dropped to/below target survivors and at least 1 finished, OR
    // 3. Leader finished and at least target survivors finished, OR
    // 4. Leader finished and 4.5 seconds grace period elapsed for trailing balls
    const allDone = activeBalls.length === 0 || finishedCount === activeBalls.length;
    const timeExpiredSinceLeader = leaderFinished && (Date.now() - leaderFinishTime > 4200);
    const quotaFinished = leaderFinished && finishedCount >= targetSurvivors;

    if (allDone || timeExpiredSinceLeader || quotaFinished || (activeBalls.length <= targetSurvivors && (leaderFinished || activeBalls.length <= 1))) {
      // Sort active balls based on performance this round
      const sortedActive = [...activeBalls].sort((a, b) => {
        if (a.finished && !b.finished) return -1;
        if (!a.finished && b.finished) return 1;
        if (a.finished && b.finished) return (a.finishPosition || 0) - (b.finishPosition || 0);
        return b.distanceTraveled - a.distanceTraveled;
      });

      // Eliminate trailing balls beyond the survivor cut line
      if (sortedActive.length > targetSurvivors) {
        const toEliminate = sortedActive.slice(targetSurvivors);
        toEliminate.forEach((ball, idx) => {
          ball.eliminated = true;
          ball.eliminatedInLevel = this.currentLevelNumber;
          ball.eliminationRank = targetSurvivors + idx + 1;
          ball.eliminationReason = ball.finished ? 'Eliminated on Cut Line' : 'Did Not Finish in Time';
          ball.eliminatedAt = Date.now();
          if (!this.currentLevelEliminations.includes(ball)) {
            this.currentLevelEliminations.push(ball);
          }
        });

        sound.playElimination();
        this.triggerScreenShake(8, 25);
      }

      // Transition to results modal
      this.stage = 'LEVEL_RESULTS';
      this.transitionTimer = this.maxTransitionDuration;
    }
  }

  private updateLevelTransition() {
    this.transitionTimer--;
    if (this.transitionTimer <= 0) {
      this.loadLevel(this.currentLevelNumber + 1);
    }
  }

  public skipLevelTransition() {
    if (this.stage === 'LEVEL_RESULTS') {
      this.loadLevel(this.currentLevelNumber + 1);
    }
  }

  // --- Camera Management ---
  private updateCamera() {
    const activeBalls = this.balls.filter((b) => !b.eliminated);
    if (activeBalls.length === 0) return;

    if (this.cameraMode === 'leader' || this.cameraMode === 'auto') {
      // Track front-runner with anticipation lead
      const leader = [...activeBalls].sort((a, b) => b.x - a.x)[0];
      if (leader) {
        this.targetCameraX = leader.x + 120;
        this.targetCameraY = leader.y - 20;
      }
    } else if (this.cameraMode === 'pack') {
      // Center of mass of active balls
      const avgX = activeBalls.reduce((sum, b) => sum + b.x, 0) / activeBalls.length;
      const avgY = activeBalls.reduce((sum, b) => sum + b.y, 0) / activeBalls.length;
      this.targetCameraX = avgX + 80;
      this.targetCameraY = avgY;
    }

    // Smooth camera damping
    this.cameraX += (this.targetCameraX - this.cameraX) * 0.08;
    this.cameraY += (this.targetCameraY - this.cameraY) * 0.08;
  }

  public getLeaderPositionX(): number {
    const active = this.balls.filter((b) => !b.eliminated);
    if (active.length === 0) return 0;
    return Math.max(...active.map((b) => b.x));
  }

  // --- Visual FX & Particles ---
  public triggerScreenShake(amount: number, duration: number = 20) {
    this.screenShake = amount;
  }

  public triggerSlowMo(scale: number, durationFrames: number) {
    this.timeScale = scale;
    this.slowMoTimer = durationFrames;
    sound.playWhoosh();
  }

  public spawnShockwave(x: number, y: number, radius: number) {
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * 7,
        vy: Math.sin(angle) * 7,
        size: 8,
        color: '#FBBF24',
        alpha: 1,
        decay: 0.03,
        shape: 'spark',
      });
    }
  }

  public triggerStampedeEvent(fromX: number, toX: number) {
    this.triggerScreenShake(14, 80);
    this.triggerSlowMo(0.7, 50);
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: fromX + Math.random() * (toX - fromX),
        y: 530 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 6,
        size: 10 + Math.random() * 12,
        color: '#D97706',
        alpha: 0.8,
        decay: 0.02,
        shape: 'smoke',
      });
    }
  }

  public spawnTidalWave(x: number) {
    sound.playSplash();
    this.triggerScreenShake(10, 40);
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x: x + Math.random() * 200,
        y: 540,
        vx: 4 + Math.random() * 6,
        vy: -Math.random() * 8,
        size: 6 + Math.random() * 8,
        color: '#38BDF8',
        alpha: 0.9,
        decay: 0.025,
        shape: 'drop',
      });
    }
  }

  public triggerDinoCharge(dinoId: string) {
    this.triggerScreenShake(16, 60);
    this.triggerSlowMo(0.6, 45);
  }

  public triggerWindGust(forceX: number) {
    sound.playWhoosh();
    this.balls.forEach((b) => {
      if (!b.eliminated) b.vx += forceX;
    });
  }

  public spawnBeetleRoll(x: number) {
    this.triggerScreenShake(8, 30);
  }

  public triggerWaterSurge(fromX: number, toX: number) {
    this.balls.forEach((b) => {
      if (!b.eliminated && b.x >= fromX && b.x <= toX) {
        b.vx += 6;
      }
    });
  }

  public triggerSandstorm() {
    this.triggerScreenShake(6, 60);
  }

  public triggerBuildingCollapse(x: number) {
    for (let i = 0; i < 35; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 160,
        y: 200 + Math.random() * 200,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 6,
        size: 8 + Math.random() * 10,
        color: '#94A3B8',
        alpha: 0.9,
        decay: 0.02,
        shape: 'square',
      });
    }
  }

  private spawnEliminationParticles(x: number, y: number, color: string) {
    for (let i = 0; i < 25; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 10,
        size: 6 + Math.random() * 6,
        color,
        alpha: 1,
        decay: 0.025,
        shape: 'circle',
      });
    }
  }

  private spawnImpactSparks(x: number, y: number) {
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        size: 4,
        color: '#FDE047',
        alpha: 1,
        decay: 0.04,
        shape: 'spark',
      });
    }
  }

  private spawnConfettiBurst(x: number, y: number) {
    const colors = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 12,
        vy: -4 - Math.random() * 8,
        size: 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.018,
        shape: 'confetti',
      });
    }
  }

  public addFloatingText(text: string, x: number, y: number, color: string, fontSize: number = 14) {
    this.floatingTexts.push({
      id: Math.random().toString(),
      text,
      x,
      y,
      color,
      fontSize,
      alpha: 1,
      vy: -1.5,
      timer: 70,
    });
  }

  private updateParticles() {
    this.particles = this.particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      return p.alpha > 0;
    });
  }

  private updateFloatingTexts() {
    this.floatingTexts = this.floatingTexts.filter((ft) => {
      ft.y += ft.vy;
      ft.timer--;
      ft.alpha = Math.max(0, ft.timer / 70);
      return ft.timer > 0;
    });
  }

  // --- Main Render Dispatch ---
  public render(ctx: CanvasRenderingContext2D, width: number, height: number) {
    ctx.clearRect(0, 0, width, height);

    // Apply Screen Shake
    ctx.save();
    if (this.screenShake > 0) {
      const sx = (Math.random() - 0.5) * this.screenShake * 2;
      const sy = (Math.random() - 0.5) * this.screenShake * 2;
      ctx.translate(sx, sy);
    }

    // 1. Render Parallax Background
    EnvironmentRenderer.renderBackground(
      ctx,
      this.currentLevelConfig,
      this.cameraX,
      width,
      height,
      this.frameCount
    );

    // 2. Apply World Camera Translation
    ctx.save();
    ctx.translate(width * 0.35 - this.cameraX, height * 0.5 - this.cameraY + 220);

    // 3. Render Track Terrain & Shortcuts
    EnvironmentRenderer.renderTrack(ctx, this.currentLevelConfig, this.frameCount);

    // 4. Render Start Gate & Finish Arch
    EnvironmentRenderer.renderStartAndFinish(ctx, this.currentLevelConfig);

    // 5. Render Obstacles
    EnvironmentRenderer.renderObstacles(ctx, this.currentLevelConfig.obstacles);

    // 6. Render Giant Animals
    this.currentLevelConfig.animals.forEach((animal) => {
      AnimalRenderer.render(ctx, animal);
    });

    // 7. Render Countryballs
    const leaderId = this.balls.find((b) => b.rank === 1 && !b.eliminated)?.id;
    this.balls.forEach((ball) => {
      CountryballRenderer.render(ctx, ball, ball.id === leaderId);
    });

    // 8. Render In-World Particles
    this.renderParticles(ctx);

    // 9. Render Floating In-World Texts
    this.renderFloatingTexts(ctx);

    ctx.restore(); // End Camera Translation
    ctx.restore(); // End Screen Shake
  }

  private renderParticles(ctx: CanvasRenderingContext2D) {
    this.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle' || p.shape === 'drop') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'spark') {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.size);
        ctx.lineTo(p.x + p.size, p.y);
        ctx.lineTo(p.x, p.y + p.size);
        ctx.lineTo(p.x - p.size, p.y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.restore();
    });
  }

  private renderFloatingTexts(ctx: CanvasRenderingContext2D) {
    this.floatingTexts.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = ft.alpha;
      ctx.font = `900 ${ft.fontSize}px system-ui, sans-serif`;
      ctx.fillStyle = ft.color;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });
  }
}
