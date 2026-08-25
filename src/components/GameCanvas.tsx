import React, { useRef, useEffect } from 'react';
import { GameEngine } from '../engine/gameEngine';

interface GameCanvasProps {
  engine: GameEngine;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ engine }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      if (!canvas || !container) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);
    window.addEventListener('resize', resize);

    const renderLoop = () => {
      try {
        engine.update();

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;

        // Reset transform and apply dpr scale
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        engine.render(ctx, width, height);

        // Countdown overlay render directly on canvas for maximum punchiness
        if (engine.stage === 'COUNTDOWN') {
          ctx.save();
          ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.fillRect(0, 0, width, height);

          ctx.textAlign = 'center';
          ctx.fillStyle = '#4eeaff';
          ctx.font = '900 20px system-ui, sans-serif';
          ctx.fillText('20 COUNTRYBALLS • 10 LEVELS • 1 CHAMPION', width / 2, height / 2 - 90);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 90px system-ui, sans-serif';
          ctx.shadowColor = '#e94560';
          ctx.shadowBlur = 25;
          const text = engine.countdownNumber === 0 ? 'GO!' : String(engine.countdownNumber);
          ctx.fillText(text, width / 2, height / 2 + 30);
          ctx.restore();
        }

        if (engine.onStateUpdate) {
          engine.onStateUpdate();
        }
      } catch (err) {
        console.error('Error in simulation render loop:', err);
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [engine]);

  return (
    <div
      ref={containerRef}
      id="game-canvas-container"
      className="relative flex-1 w-full h-full overflow-hidden bg-[#1a1a2e]"
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-default" />
    </div>
  );
};

