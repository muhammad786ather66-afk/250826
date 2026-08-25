import { GiantAnimal } from '../types';

export class AnimalRenderer {
  public static render(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    ctx.save();
    ctx.translate(animal.x, animal.y);

    // Direction flip
    if (!animal.facingLeft) {
      ctx.scale(-1, 1);
    }
    ctx.scale(animal.scale, animal.scale);

    // Shadow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, animal.width * 0.45, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fill();
    ctx.restore();

    // Render by animal type
    switch (animal.type) {
      case 'gorilla':
      case 'kaiju_gorilla':
        this.drawGorilla(ctx, animal);
        break;
      case 'elephant':
        this.drawElephant(ctx, animal);
        break;
      case 'rhino':
        this.drawRhino(ctx, animal);
        break;
      case 'shark':
      case 'orca':
        this.drawSharkOrca(ctx, animal);
        break;
      case 'tentacle':
        this.drawTentacle(ctx, animal);
        break;
      case 'trex':
        this.drawTrex(ctx, animal);
        break;
      case 'triceratops':
        this.drawTriceratops(ctx, animal);
        break;
      case 'polar_bear':
        this.drawPolarBear(ctx, animal);
        break;
      case 'spider':
        this.drawSpider(ctx, animal);
        break;
      case 'mantis':
        this.drawMantis(ctx, animal);
        break;
      case 'crocodile':
        this.drawCrocodile(ctx, animal);
        break;
      case 'frog':
        this.drawFrog(ctx, animal);
        break;
      case 'scorpion':
        this.drawScorpion(ctx, animal);
        break;
      case 'serpent':
        this.drawSerpent(ctx, animal);
        break;
      case 'titan_beast':
      default:
        this.drawTitanBeast(ctx, animal);
        break;
    }

    // Name tag & Status overhead
    this.drawAnimalBadge(ctx, animal);

    ctx.restore();
  }

  // 1. GORILLA / KAIJU APE
  private static drawGorilla(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const isAttacking = animal.state === 'ATTACK' || animal.attackAnim > 0;
    const walkOffset = Math.sin(animal.animationFrame * 0.15) * 8;
    const armAngle = isAttacking ? -0.8 + Math.sin(animal.animationFrame * 0.4) * 0.6 : Math.sin(animal.animationFrame * 0.15) * 0.4;

    // Torso / Chest
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, -60 + walkOffset * 0.3, 55, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Silverback / Chest plate
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.ellipse(10, -58 + walkOffset * 0.3, 30, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.arc(28, -95 + walkOffset * 0.4, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Face / Brow
    ctx.fillStyle = '#1A1A1A';
    ctx.beginPath();
    ctx.ellipse(38, -92 + walkOffset * 0.4, 16, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Red/Amber Eyes
    ctx.fillStyle = isAttacking ? '#EF4444' : '#FBBF24';
    ctx.beginPath();
    ctx.arc(42, -96 + walkOffset * 0.4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Arms
    ctx.save();
    ctx.translate(15, -70);
    ctx.rotate(armAngle);
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.roundRect(-12, 0, 32, 75, 14);
    ctx.fill();
    ctx.stroke();
    // Fist
    ctx.beginPath();
    ctx.arc(4, 75, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Back Arm
    ctx.save();
    ctx.translate(-25, -65);
    ctx.rotate(-armAngle * 0.8);
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.roundRect(-10, 0, 28, 70, 12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Legs
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.roundRect(-35, -25 + walkOffset, 24, 30, 8);
    ctx.roundRect(10, -25 - walkOffset, 24, 30, 8);
    ctx.fill();
  }

  // 2. ELEPHANT
  private static drawElephant(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const walk = Math.sin(animal.animationFrame * 0.12) * 6;
    const trunkSwing = Math.sin(animal.animationFrame * 0.2) * 12;

    // Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-15, -60, 65, 48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(38, -65, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Big Ear
    ctx.fillStyle = '#64748B';
    ctx.beginPath();
    ctx.ellipse(15, -65, 20, 28, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // White Ivory Tusk
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(45, -50);
    ctx.quadraticCurveTo(75, -45, 80, -70);
    ctx.quadraticCurveTo(68, -48, 48, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Trunk
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(55, -55);
    ctx.quadraticCurveTo(75, -20 + trunkSwing, 70 + trunkSwing, 10);
    ctx.stroke();

    // Eye
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(42, -72, 4, 0, Math.PI * 2);
    ctx.fill();

    // 4 Pillar Legs
    ctx.fillStyle = animal.color;
    [-45, -20, 10, 35].forEach((lx, idx) => {
      const legWalk = idx % 2 === 0 ? walk : -walk;
      ctx.fillRect(lx, -25 + legWalk, 18, 30);
    });
  }

  // 3. RHINO
  private static drawRhino(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const walk = Math.sin(animal.animationFrame * 0.2) * 5;

    // Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-10, -45, 58, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.ellipse(40, -45, 30, 24, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Giant Horn
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.moveTo(52, -50);
    ctx.lineTo(82, -82);
    ctx.lineTo(64, -40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Small Horn
    ctx.beginPath();
    ctx.moveTo(42, -56);
    ctx.lineTo(55, -72);
    ctx.lineTo(48, -50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Eye
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(36, -52, 4, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = animal.color;
    [-40, -15, 15, 38].forEach((lx, idx) => {
      ctx.fillRect(lx, -18 + (idx % 2 === 0 ? walk : -walk), 16, 22);
    });
  }

  // 4. SHARK / ORCA
  private static drawSharkOrca(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const swim = Math.sin(animal.animationFrame * 0.2) * 6;
    const isOrca = animal.type === 'orca';

    // Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, -30 + swim, 75, 32, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // White belly
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.ellipse(10, -18 + swim, 55, 18, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Dorsal Fin
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.moveTo(-10, -55 + swim);
    ctx.lineTo(15, -85 + swim);
    ctx.lineTo(25, -55 + swim);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tail fin
    ctx.beginPath();
    ctx.moveTo(-70, -30 + swim);
    ctx.lineTo(-95, -58 + swim);
    ctx.lineTo(-85, -30 + swim);
    ctx.lineTo(-95, -2 + swim);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sharp Teeth / Jaws
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(50 + i * 4, -25 + swim);
      ctx.lineTo(52 + i * 4, -18 + swim);
      ctx.lineTo(54 + i * 4, -25 + swim);
      ctx.fill();
    }

    // Eye
    ctx.fillStyle = isOrca ? '#FFFFFF' : '#000000';
    ctx.beginPath();
    ctx.arc(52, -36 + swim, isOrca ? 6 : 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. TENTACLE
  private static drawTentacle(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const sway = Math.sin(animal.animationFrame * 0.18) * 18;

    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(20 + sway, -50, -30 + sway, -110, 40 + sway * 1.5, -150);
    ctx.stroke();

    // Suckers
    ctx.fillStyle = animal.secondaryColor;
    for (let i = 1; i <= 6; i++) {
      ctx.beginPath();
      ctx.arc(10 + sway * (i / 6), -i * 22, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 6. T-REX
  private static drawTrex(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const walk = Math.sin(animal.animationFrame * 0.22) * 8;
    const jawOpen = animal.state === 'ATTACK' ? 14 : Math.sin(animal.animationFrame * 0.1) * 6;

    // Heavy Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-15, -65, 60, 42, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Muscular Tail
    ctx.beginPath();
    ctx.moveTo(-60, -65);
    ctx.quadraticCurveTo(-110, -50, -135, -20);
    ctx.quadraticCurveTo(-90, -45, -50, -50);
    ctx.fill();
    ctx.stroke();

    // Massive Head & Snout
    ctx.beginPath();
    ctx.roundRect(25, -115, 65, 42, 10);
    ctx.fill();
    ctx.stroke();

    // Lower Jaw
    ctx.beginPath();
    ctx.roundRect(30, -78 + jawOpen, 55, 18, 6);
    ctx.fill();
    ctx.stroke();

    // Razor Sharp Teeth
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(40 + i * 6, -74);
      ctx.lineTo(43 + i * 6, -65);
      ctx.lineTo(46 + i * 6, -74);
      ctx.fill();
    }

    // Glowing Predator Eye
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(42, -100, 5, 0, Math.PI * 2);
    ctx.fill();

    // Tiny Arms
    ctx.fillStyle = animal.color;
    ctx.fillRect(15, -60, 16, 8);

    // Powerful Stomping Legs
    ctx.fillRect(-25, -35 + walk, 22, 40);
    ctx.fillRect(10, -35 - walk, 22, 40);
  }

  // 7. TRICERATOPS
  private static drawTriceratops(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const walk = Math.sin(animal.animationFrame * 0.18) * 5;

    // Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-15, -48, 55, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Shield Frill
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.arc(28, -65, 32, -Math.PI * 0.8, Math.PI * 0.3);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(40, -48, 25, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Brow Horns (2 long white horns)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(35, -62);
    ctx.lineTo(75, -88);
    ctx.lineTo(46, -55);
    ctx.fill();
    ctx.stroke();

    // Nose horn
    ctx.beginPath();
    ctx.moveTo(56, -48);
    ctx.lineTo(72, -58);
    ctx.lineTo(58, -42);
    ctx.fill();

    // Legs
    ctx.fillStyle = animal.color;
    [-40, -15, 12, 35].forEach((lx, idx) => {
      ctx.fillRect(lx, -20 + (idx % 2 === 0 ? walk : -walk), 15, 24);
    });
  }

  // 8. POLAR BEAR
  private static drawPolarBear(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const walk = Math.sin(animal.animationFrame * 0.16) * 6;

    // White fur body
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(-15, -50, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.ellipse(38, -58, 28, 22, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Black nose & ear
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(60, -56, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(28, -75, 6, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.beginPath();
    ctx.arc(42, -64, 4, 0, Math.PI * 2);
    ctx.fill();

    // Big Paws
    ctx.fillStyle = '#F8FAFC';
    [-40, -15, 15, 38].forEach((lx, idx) => {
      ctx.fillRect(lx, -20 + (idx % 2 === 0 ? walk : -walk), 18, 25);
    });
  }

  // 9. SPIDER
  private static drawSpider(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const crawl = Math.sin(animal.animationFrame * 0.3) * 10;

    // Abdomen
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(-35, -45, 40, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Cephalothorax
    ctx.beginPath();
    ctx.arc(15, -45, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glowing Spider Eyes (4 red dots)
    ctx.fillStyle = '#EF4444';
    [-4, 4].forEach((ey) => {
      ctx.beginPath();
      ctx.arc(32, -45 + ey, 3, 0, Math.PI * 2);
      ctx.arc(24, -45 + ey * 1.6, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // 8 Spindly Jointed Legs
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      const legOff = i * 14 - 20;
      const step = i % 2 === 0 ? crawl : -crawl;
      // Right leg
      ctx.beginPath();
      ctx.moveTo(10 + legOff, -45);
      ctx.lineTo(25 + legOff * 1.4, -75 + step);
      ctx.lineTo(40 + legOff * 1.8, -5);
      ctx.stroke();
    }
  }

  // 10. MANTIS
  private static drawMantis(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const sway = Math.sin(animal.animationFrame * 0.2) * 5;

    // Thorax
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-20, -20);
    ctx.lineTo(20, -75 + sway);
    ctx.stroke();

    // Triangular Head
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.moveTo(25, -95 + sway);
    ctx.lineTo(42, -75 + sway);
    ctx.lineTo(15, -75 + sway);
    ctx.closePath();
    ctx.fill();

    // Large Compound Eyes
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(18, -82 + sway, 6, 0, Math.PI * 2);
    ctx.arc(38, -82 + sway, 6, 0, Math.PI * 2);
    ctx.fill();

    // Scythe Forelegs (Raptorial arms)
    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(20, -70 + sway);
    ctx.lineTo(48, -105 + sway);
    ctx.lineTo(35, -60 + sway);
    ctx.stroke();
  }

  // 11. CROCODILE
  private static drawCrocodile(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const wiggle = Math.sin(animal.animationFrame * 0.25) * 6;

    // Low Scaly Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, -25 + wiggle, 68, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Long Snout & Snapping Jaw
    ctx.beginPath();
    ctx.roundRect(40, -32 + wiggle, 55, 15, 6);
    ctx.fill();
    ctx.stroke();

    // Teeth
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(48 + i * 8, -20 + wiggle, 4, 6);
    }

    // Yellow slit eye
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(42, -36 + wiggle, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 12. FROG
  private static drawFrog(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const hop = Math.abs(Math.sin(animal.animationFrame * 0.2)) * 14;

    // Round Poison Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.arc(0, -35 - hop, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Spots
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.arc(-10, -42 - hop, 8, 0, Math.PI * 2);
    ctx.arc(12, -30 - hop, 10, 0, Math.PI * 2);
    ctx.fill();

    // Big Bulging Eyes on Top
    [-18, 18].forEach((ex) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex, -68 - hop, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(ex + 2, -68 - hop, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // 13. SCORPION
  private static drawScorpion(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const stingerWhip = Math.sin(animal.animationFrame * 0.2) * 12;

    // Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, -30, 45, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Segmented Arching Tail
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-35, -30);
    ctx.quadraticCurveTo(-75, -80, -40 + stingerWhip, -110);
    ctx.stroke();

    // Glowing Stinger Bulb
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.arc(-40 + stingerWhip, -110, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pincers
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(30, -25);
    ctx.lineTo(60, -45);
    ctx.lineTo(75, -35);
    ctx.stroke();
  }

  // 14. SERPENT
  private static drawSerpent(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const wave = Math.sin(animal.animationFrame * 0.25) * 14;

    // S-curve body
    ctx.strokeStyle = animal.color;
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-80, -20 + wave);
    ctx.bezierCurveTo(-40, -55 - wave, 20, 5 + wave, 65, -40);
    ctx.stroke();

    // Serpent Head
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(75, -40, 22, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Red Forked Tongue
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(95, -40);
    ctx.lineTo(112, -40);
    ctx.lineTo(118, -45);
    ctx.moveTo(112, -40);
    ctx.lineTo(118, -35);
    ctx.stroke();
  }

  // 15. TITAN BEAST (FINAL BOSS)
  private static drawTitanBeast(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    const pulse = Math.sin(animal.animationFrame * 0.2) * 6;

    // Energy Aura
    ctx.save();
    ctx.fillStyle = 'rgba(234, 179, 8, 0.15)';
    ctx.beginPath();
    ctx.arc(0, -70, 95 + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Mighty Titan Body
    ctx.fillStyle = animal.color;
    ctx.beginPath();
    ctx.ellipse(0, -70, 70, 55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Golden Crown & Horns
    ctx.fillStyle = animal.secondaryColor;
    ctx.beginPath();
    ctx.moveTo(-35, -125);
    ctx.lineTo(-15, -95);
    ctx.lineTo(0, -135);
    ctx.lineTo(15, -95);
    ctx.lineTo(35, -125);
    ctx.lineTo(0, -90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Sovereign Eyes
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(28, -95, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  private static drawAnimalBadge(ctx: CanvasRenderingContext2D, animal: GiantAnimal) {
    ctx.save();
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';

    const text = animal.name;
    const textW = ctx.measureText(text).width;
    const tagY = -animal.height * 0.95;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.beginPath();
    ctx.roundRect(-textW / 2 - 8, tagY - 14, textW + 16, 18, 9);
    ctx.fill();

    ctx.fillStyle = '#FBBF24';
    ctx.fillText(text, 0, tagY);
    ctx.restore();
  }
}
