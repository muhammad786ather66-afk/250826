import { LevelConfig, Obstacle, TrackPoint } from '../types';

export class EnvironmentRenderer {
  public static renderBackground(
    ctx: CanvasRenderingContext2D,
    config: LevelConfig,
    cameraX: number,
    canvasW: number,
    canvasH: number,
    time: number
  ) {
    // 1. Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, canvasH);
    skyGrad.addColorStop(0, config.bgGradient[0]);
    skyGrad.addColorStop(0.5, config.bgGradient[1]);
    skyGrad.addColorStop(1, config.bgGradient[2]);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // 2. Parallax Distant Layer (Mountains / Volcanoes / Skyscrapers)
    ctx.save();
    const par1 = cameraX * 0.15;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, canvasH);

    for (let x = -100; x < canvasW + 200; x += 150) {
      const worldX = x + par1;
      let peakY = canvasH * 0.45;
      if (config.trackTheme === 'dinosaur') {
        peakY += Math.sin(worldX * 0.005) * 80;
      } else if (config.trackTheme === 'city') {
        peakY = canvasH * 0.3 + (Math.abs(Math.sin(worldX * 0.01)) * 120);
      } else {
        peakY += Math.sin(worldX * 0.003) * 60;
      }
      ctx.lineTo(x, peakY);
    }
    ctx.lineTo(canvasW, canvasH);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. Midground Layer (Trees / Ruins / Icebergs)
    ctx.save();
    const par2 = cameraX * 0.35;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.moveTo(0, canvasH);
    for (let x = -80; x < canvasW + 160; x += 100) {
      const worldX = x + par2;
      const h = canvasH * 0.6 + Math.sin(worldX * 0.008) * 40;
      ctx.lineTo(x, h);
    }
    ctx.lineTo(canvasW, canvasH);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  public static renderTrack(
    ctx: CanvasRenderingContext2D,
    config: LevelConfig,
    time: number
  ) {
    const pts = config.checkpoints;

    // Render Main Ground Polygon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);

    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      ctx.lineTo(p.x, p.y);
    }

    ctx.lineTo(pts[pts.length - 1].x + 400, 1000);
    ctx.lineTo(pts[0].x - 400, 1000);
    ctx.closePath();

    // Ground fill with gradient
    const groundGrad = ctx.createLinearGradient(0, 450, 0, 800);
    groundGrad.addColorStop(0, config.groundColor);
    groundGrad.addColorStop(1, config.groundDetailColor);
    ctx.fillStyle = groundGrad;
    ctx.fill();

    // Render Track Surface Details & Segments
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const type = p1.type || 'ground';

      ctx.save();
      if (type === 'bridge') {
        // Wooden bridge planks
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Planks
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const steps = Math.floor(dist / 20);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const px = p1.x + (p2.x - p1.x) * t;
          const py = p1.y + (p2.y - p1.y) * t;
          ctx.beginPath();
          ctx.moveTo(px, py - 6);
          ctx.lineTo(px, py + 6);
          ctx.stroke();
        }
      } else if (type === 'ice' || type === 'cracking_ice') {
        // Glossy icy surface
        ctx.strokeStyle = '#BAE6FD';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      } else if (type === 'water') {
        // Shimmering water rapids
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        for (let wx = p1.x; wx <= p2.x; wx += 20) {
          const t = (wx - p1.x) / (p2.x - p1.x);
          const wy = p1.y + (p2.y - p1.y) * t + Math.sin(wx * 0.05 + time * 0.1) * 5;
          ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      } else if (type === 'boost') {
        // Neon boost strip
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      } else {
        // Standard terrain top rim
        ctx.strokeStyle = config.groundDetailColor;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Render Shortcuts
    config.shortcuts.forEach((sc) => {
      ctx.save();
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(sc.points[0].x, sc.points[0].y);
      for (let i = 1; i < sc.points.length; i++) {
        ctx.lineTo(sc.points[i].x, sc.points[i].y);
      }
      ctx.stroke();

      // Shortcut Sign
      ctx.fillStyle = '#E11D48';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('⚡ SHORTCUT', sc.entryX, sc.points[0].y - 20);
      ctx.restore();
    });

    ctx.restore();
  }

  public static renderObstacles(ctx: CanvasRenderingContext2D, obstacles: Obstacle[]) {
    obstacles.forEach((obs) => {
      if (!obs.active) return;
      ctx.save();
      ctx.translate(obs.x, obs.y);
      ctx.rotate(obs.rotation);

      if (obs.type === 'rolling_log') {
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.roundRect(-obs.width / 2, -obs.height / 2, obs.width, obs.height, 6);
        ctx.fill();
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (obs.type === 'falling_rock' || obs.type === 'falling_debris') {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(0, 0, obs.width / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (obs.type === 'spider_web') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, obs.width / 2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (obs.type === 'water_wave') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.beginPath();
        ctx.ellipse(0, 0, obs.width / 2, obs.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (obs.type === 'rotating_beam') {
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(-obs.width / 2, -obs.height / 2, obs.width, obs.height);
        ctx.strokeStyle = '#FEE2E2';
        ctx.lineWidth = 2;
        ctx.strokeRect(-obs.width / 2, -obs.height / 2, obs.width, obs.height);
      }

      ctx.restore();
    });
  }

  public static renderStartAndFinish(
    ctx: CanvasRenderingContext2D,
    config: LevelConfig
  ) {
    const startPt = config.checkpoints[0];
    const finishPt = config.checkpoints[config.checkpoints.length - 1];

    // START GATE
    ctx.save();
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(startPt.x - 40, startPt.y - 120, 15, 120);
    ctx.fillRect(startPt.x + 120, startPt.y - 120, 15, 120);
    ctx.fillRect(startPt.x - 40, startPt.y - 120, 175, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('START', startPt.x + 47, startPt.y - 100);
    ctx.restore();

    // FINISH LINE ARCH
    ctx.save();
    const fx = finishPt.x;
    const fy = finishPt.y;

    // Pillars
    ctx.fillStyle = '#EAB308';
    ctx.fillRect(fx - 20, fy - 160, 20, 160);
    ctx.fillRect(fx + 160, fy - 160, 20, 160);

    // Arch Banner
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(fx - 20, fy - 160, 200, 45);

    // Checkered Ribbon
    for (let c = 0; c < 8; c++) {
      ctx.fillStyle = c % 2 === 0 ? '#000000' : '#FFFFFF';
      ctx.fillRect(fx - 20 + c * 25, fy - 140, 25, 20);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FINISH LINE', fx + 80, fy - 145);
    ctx.restore();
  }
}
