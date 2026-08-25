import { CountryballState } from '../types';

export class CountryballRenderer {
  public static render(ctx: CanvasRenderingContext2D, ball: CountryballState, isLeader: boolean = false) {
    if (ball.eliminated) return;

    ctx.save();
    ctx.translate(ball.x, ball.y);

    // 1. Draw Drop Shadow underneath
    ctx.save();
    ctx.beginPath();
    const shadowScale = Math.max(0.2, 1 - Math.abs(ball.vy) * 0.04);
    ctx.ellipse(0, ball.radius * 0.95, ball.radius * 0.9 * shadowScale, ball.radius * 0.3 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fill();
    ctx.restore();

    // 2. Apply Squash and Stretch
    ctx.scale(ball.squashX, ball.squashY);

    // Flashing when invulnerable
    if (ball.invulnerableTimer > 0 && Math.floor(ball.invulnerableTimer / 4) % 2 === 0) {
      ctx.globalAlpha = 0.5;
    }

    // 3. Draw Spherical Flag (Clipped Circle)
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
    ctx.clip();

    // Rotate flag with rolling physics
    ctx.save();
    ctx.rotate(ball.angle);
    ball.country.drawFlag(ctx, ball.radius, ball.rotX, ball.rotY);
    ctx.restore();

    // 4. 3D Sphere Shading Overlay (Lighting & Depth)
    const sphereGrad = ctx.createRadialGradient(
      -ball.radius * 0.35,
      -ball.radius * 0.35,
      ball.radius * 0.1,
      0,
      0,
      ball.radius
    );
    sphereGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    sphereGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.0)');
    sphereGrad.addColorStop(0.85, 'rgba(0, 0, 0, 0.25)');
    sphereGrad.addColorStop(1, 'rgba(0, 0, 0, 0.65)');

    ctx.fillStyle = sphereGrad;
    ctx.fill();

    ctx.restore(); // End of clipped sphere

    // 5. Sphere Border
    ctx.beginPath();
    ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // 6. Cartoon Eyes & Expressions
    this.drawEyes(ctx, ball);

    // 7. Status Effects Overlay
    if (ball.statusEffect === 'boosted') {
      this.drawBoostAura(ctx, ball.radius);
    } else if (ball.statusEffect === 'slipping') {
      this.drawSlippingIcon(ctx, ball.radius);
    } else if (ball.stunTimer > 0) {
      this.drawDizzyStars(ctx, ball.radius, ball.stunTimer);
    }

    // 8. Name Label & Rank
    this.drawLabel(ctx, ball, isLeader);

    ctx.restore();
  }

  private static drawEyes(ctx: CanvasRenderingContext2D, ball: CountryballState) {
    const r = ball.radius;
    // Look in direction of motion
    const lookX = Math.max(-0.4, Math.min(0.4, ball.vx * 0.05));
    const eyeY = -r * 0.15;
    const eyeSpacing = r * 0.28;
    const eyeW = r * 0.24;
    const eyeH = r * 0.32;

    ctx.save();
    ctx.translate(lookX * r * 0.6, 0);

    if (ball.expression === 'scared') {
      // Wide terrified eyes with tiny pupils
      [-eyeSpacing, eyeSpacing].forEach((ex) => {
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, eyeW * 1.3, eyeH * 1.3, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Tiny pupil
        ctx.beginPath();
        ctx.arc(ex + lookX * 3, eyeY, eyeW * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = '#000000';
        ctx.fill();
      });
    } else if (ball.expression === 'happy') {
      // Cute ^ ^ arches
      [-eyeSpacing, eyeSpacing].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, eyeY, eyeW * 1.1, Math.PI * 1.15, Math.PI * 1.85);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.stroke();
      });
    } else if (ball.expression === 'dizzy') {
      // Spiral eyes
      [-eyeSpacing, eyeSpacing].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, eyeY, eyeW * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // X marks
        ctx.beginPath();
        ctx.moveTo(ex - 4, eyeY - 4);
        ctx.lineTo(ex + 4, eyeY + 4);
        ctx.moveTo(ex + 4, eyeY - 4);
        ctx.lineTo(ex - 4, eyeY + 4);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    } else if (ball.expression === 'determined') {
      // Angled eyes > <
      ctx.beginPath();
      // Left eye
      ctx.ellipse(-eyeSpacing, eyeY, eyeW, eyeH * 0.9, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-eyeSpacing + 2, eyeY, eyeW * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = '#000000';
      ctx.fill();

      // Right eye
      ctx.beginPath();
      ctx.ellipse(eyeSpacing, eyeY, eyeW, eyeH * 0.9, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(eyeSpacing + 2, eyeY, eyeW * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = '#000000';
      ctx.fill();
    } else {
      // Normal cute eyes looking forward
      [-eyeSpacing, eyeSpacing].forEach((ex) => {
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, eyeW, eyeH, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Black Pupil
        ctx.beginPath();
        ctx.ellipse(ex + lookX * 4 + 1, eyeY, eyeW * 0.55, eyeH * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#000000';
        ctx.fill();

        // White Glint
        ctx.beginPath();
        ctx.arc(ex + lookX * 4 - 1, eyeY - 2, eyeW * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      });
    }

    ctx.restore();
  }

  private static drawBoostAura(ctx: CanvasRenderingContext2D, r: number) {
    ctx.save();
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  private static drawSlippingIcon(ctx: CanvasRenderingContext2D, r: number) {
    ctx.save();
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❄️', 0, -r * 1.35);
    ctx.restore();
  }

  private static drawDizzyStars(ctx: CanvasRenderingContext2D, r: number, timer: number) {
    ctx.save();
    const rot = (timer * 0.2) % (Math.PI * 2);
    ctx.translate(0, -r * 1.25);
    ctx.rotate(rot);
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('⭐', 12, 0);
    ctx.fillText('⭐', -12, 0);
    ctx.restore();
  }

  private static drawLabel(ctx: CanvasRenderingContext2D, ball: CountryballState, isLeader: boolean) {
    const r = ball.radius;
    ctx.save();
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';

    const text = ball.country.name;
    const textWidth = ctx.measureText(text).width;
    const tagY = -r * 1.35;

    // Background pill
    ctx.fillStyle = isLeader ? 'rgba(234, 179, 8, 0.95)' : 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.roundRect(-textWidth / 2 - 7, tagY - 12, textWidth + 14, 16, 8);
    ctx.fill();

    if (isLeader) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Text
    ctx.fillStyle = isLeader ? '#000000' : '#FFFFFF';
    ctx.fillText(text, 0, tagY);

    // Crown for 1st place leader
    if (isLeader) {
      ctx.font = '12px sans-serif';
      ctx.fillText('👑', 0, tagY - 14);
    }

    ctx.restore();
  }
}
