import { useEffect, useRef } from 'react';

export function HarmonicLatticeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let t = 0;
    let animationFrameId = 0;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const waves = [
      { amp: 36, freq: 0.016, speed: 0.03, color: '#4F46E5', width: 2.2 },
      { amp: 24, freq: 0.024, speed: -0.02, color: '#06B6D4', width: 1.6 },
      { amp: 14, freq: 0.035, speed: 0.045, color: 'rgba(255,255,255,0.45)', width: 1 },
    ];

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, w, h);

      // Subtle technical grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Layered harmonic waves in indigo and cyan
      for (const wave of waves) {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.width;
        for (let px = 0; px <= w; px += 4) {
          const py =
            h / 2 +
            Math.sin(px * wave.freq + t * wave.speed) *
              wave.amp *
              Math.cos(px * 0.004);
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      t += 1;
      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={560}
      height={280}
      className="w-full h-48 sm:h-64 lg:h-72 block"
    />
  );
}
