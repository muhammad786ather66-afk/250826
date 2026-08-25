import { CountryballState, GiantAnimal, Obstacle, TrackPoint } from '../types';

export class PhysicsEngine {
  public static GRAVITY = 0.38;
  public static AIR_RESISTANCE = 0.996;
  public static GROUND_FRICTION = 0.985;

  // Update countryball kinematics
  public static updateBall(ball: CountryballState, groundPoints: TrackPoint[], floorY: number) {
    if (ball.eliminated) return;

    // Apply gravity
    ball.vy += this.GRAVITY;

    // Apply air resistance
    ball.vx *= this.AIR_RESISTANCE;
    ball.vy *= this.AIR_RESISTANCE;

    // Update position
    ball.x += ball.vx;
    ball.y += ball.vy;

    // Roll angle according to horizontal speed
    const rollSpeed = ball.vx / ball.radius;
    ball.angle += rollSpeed;
    ball.rotY += rollSpeed * 0.7;

    // Smooth squash/stretch recovery
    ball.squashX += (1 - ball.squashX) * 0.15;
    ball.squashY += (1 - ball.squashY) * 0.15;

    // Update invulnerability & stun timers
    if (ball.invulnerableTimer > 0) ball.invulnerableTimer--;
    if (ball.stunTimer > 0) {
      ball.stunTimer--;
      ball.expression = 'dizzy';
    }

    // Ground collision check against track segments
    ball.isGrounded = false;
    ball.statusEffect = null;

    for (let i = 0; i < groundPoints.length - 1; i++) {
      const p1 = groundPoints[i];
      const p2 = groundPoints[i + 1];

      if (ball.x >= p1.x - 30 && ball.x <= p2.x + 30) {
        // Interpolate surface height
        const t = Math.max(0, Math.min(1, (ball.x - p1.x) / (p2.x - p1.x)));
        const groundY = p1.y + t * (p2.y - p1.y);

        if (ball.y + ball.radius >= groundY && ball.y - ball.radius <= groundY + 40) {
          // Ball is touching/on the surface
          if (ball.vy > 0) {
            ball.y = groundY - ball.radius;
            ball.vy = -ball.vy * 0.22 * ball.country.personality.bounciness; // Low bounce
            ball.isGrounded = true;

            // Surface type friction / dynamics
            const surfType = p1.type || 'ground';
            if (surfType === 'ice') {
              ball.vx *= 0.998; // Super slippery!
              ball.statusEffect = 'slipping';
            } else if (surfType === 'mud') {
              ball.vx *= 0.94; // Slow down without stalling
              ball.statusEffect = 'webbed';
            } else if (surfType === 'water') {
              ball.vy *= 0.6;
              ball.vx += 1.2; // Water current forward push!
              ball.statusEffect = 'swimming';
            } else if (surfType === 'quicksand') {
              ball.vx *= 0.92;
              ball.vy += 0.08; // Sink slightly
            } else if (surfType === 'boost') {
              ball.vx = Math.max(ball.vx + 3.5, 15); // Powerful boost speed!
              ball.statusEffect = 'boosted';
            } else if (surfType === 'ramp') {
              ball.vx += 0.8;
              if (ball.vx > 7 && Math.random() < 0.25) {
                ball.vy = -7.5; // Launch ramp jump!
              }
            } else if (surfType === 'cracking_ice') {
              ball.vx *= 0.98;
              ball.statusEffect = 'slipping';
            } else {
              ball.vx *= this.GROUND_FRICTION;
            }

            // Slope dynamic push (downhills give acceleration, uphills don't stall)
            const slope = (p2.y - p1.y) / (p2.x - p1.x);
            if (slope > 0) {
              ball.vx += slope * 0.5; // Downhill roll speed
            } else {
              ball.vx += Math.max(-0.12, slope * 0.25); // Gentle uphill drag
            }
          }
        }
      }
    }

    // Bottom elimination floor
    if (ball.y > floorY && !ball.eliminated) {
      ball.eliminated = true;
      ball.eliminationReason = 'Fell into the abyss';
      ball.eliminatedAt = Date.now();
    }
  }

  // Elastic collision between two balls
  public static resolveBallCollision(b1: CountryballState, b2: CountryballState): boolean {
    if (b1.eliminated || b2.eliminated) return false;

    const dx = b2.x - b1.x;
    const dy = b2.y - b1.y;
    const distSq = dx * dx + dy * dy;
    const minDist = b1.radius + b2.radius;

    if (distSq < minDist * minDist && distSq > 0) {
      const dist = Math.sqrt(distSq);
      const nx = dx / dist;
      const ny = dy / dist;

      // Separate balls
      const overlap = minDist - dist;
      b1.x -= nx * overlap * 0.5;
      b1.y -= ny * overlap * 0.5;
      b2.x += nx * overlap * 0.5;
      b2.y += ny * overlap * 0.5;

      // Normal velocity
      const kx = b1.vx - b2.vx;
      const ky = b1.vy - b2.vy;
      const p = 2 * (nx * kx + ny * ky) / 2; // Equal mass

      const restitution = 0.75;
      b1.vx -= p * nx * restitution;
      b1.vy -= p * ny * restitution;
      b2.vx += p * nx * restitution;
      b2.vy += p * ny * restitution;

      // Squash deformation
      b1.squashX = 0.8;
      b1.squashY = 1.2;
      b2.squashX = 0.8;
      b2.squashY = 1.2;

      return true;
    }
    return false;
  }

  // Animal collision with ball
  public static resolveAnimalBallCollision(animal: GiantAnimal, ball: CountryballState): { hit: boolean; force: number } {
    if (ball.eliminated || ball.invulnerableTimer > 0) return { hit: false, force: 0 };
    if (animal.attackCooldown > 30) return { hit: false, force: 0 }; // During recovery/taunt cooldown, balls can slip past

    const animalCenterX = animal.x + (animal.facingLeft ? -animal.width * 0.05 : animal.width * 0.05);
    const animalCenterY = animal.y - animal.height * 0.45;
    const dx = ball.x - animalCenterX;
    const dy = ball.y - animalCenterY;
    const dist = Math.hypot(dx, dy);
    const hitboxR = Math.max(animal.width, animal.height) * 0.38;

    if (dist < hitboxR + ball.radius) {
      const angle = Math.atan2(dy, dx);
      const force = 10 + Math.random() * 6;

      // Dynamic launch: 65% chance to be launched UPWARD & FORWARD over the beast, 35% side deflection
      const launchForward = Math.random() < 0.65 || ball.x > animal.x;
      if (launchForward) {
        ball.vx = Math.abs(Math.cos(angle) * force) + 5 + Math.random() * 4;
        ball.vy = -10 - Math.random() * 5; // Launch high over the animal!
      } else {
        ball.vx = Math.cos(angle) * force * 0.7 + (animal.facingLeft ? -3 : 3);
        ball.vy = -8 - Math.random() * 4;
      }

      ball.invulnerableTimer = 45; // Longer invulnerability to prevent chain-trapping
      ball.stunTimer = 20;
      ball.squashX = 1.4;
      ball.squashY = 0.6;
      ball.lastHitTime = Date.now();
      ball.expression = 'scared';
      ball.expressionTimer = 60;

      // Trigger animal attack cooldown so the whole pack isn't wiped simultaneously
      animal.attackCooldown = 55 + Math.floor(Math.random() * 30);
      animal.attackAnim = 30;

      return { hit: true, force };
    }
    return { hit: false, force: 0 };
  }

  // Obstacle collision
  public static resolveObstacleCollision(obs: Obstacle, ball: CountryballState): boolean {
    if (ball.eliminated || !obs.active) return false;

    const dx = ball.x - obs.x;
    const dy = ball.y - obs.y;
    const dist = Math.hypot(dx, dy);

    if (dist < (obs.width / 2) + ball.radius) {
      const angle = Math.atan2(dy, dx);
      ball.vx = Math.cos(angle) * 6 + obs.vx + 2; // Always give slight forward deflection
      ball.vy = -7 - Math.random() * 4; // Pop upward
      ball.squashX = 0.8;
      ball.squashY = 1.25;
      return true;
    }
    return false;
  }
}

