import { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/soundEngine';

export default function FireworksCanvas({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];
    let rockets = [];
    let launchTimer = 0;

    const palette = [
      '#ff5e9c',
      '#ff9bc3',
      '#ffd9a0',
      '#f4b898',
      '#c5a3ff',
      '#fff8f3',
      '#ff7b89',
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (x, y, heartShape = false) => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = heartShape ? 46 : 56;
      soundEngine.playFireworkBurst();

      for (let i = 0; i < count; i++) {
        let vx = 0;
        let vy = 0;
        if (heartShape) {
          const t = (Math.PI * 2 * i) / count;
          vx = 16 * Math.pow(Math.sin(t), 3) * 0.22;
          vy =
            -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) *
            0.22;
        } else {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
          const speed = Math.random() * 4.4 + 1.4;
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }
        particles.push({
          x,
          y,
          vx,
          vy,
          alpha: 1,
          decay: Math.random() * 0.012 + 0.008,
          size: Math.random() * 2.5 + 1.5,
          color: Math.random() > 0.25 ? color : '#fff8f3',
        });
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: Math.random() * (width * 0.72) + width * 0.14,
        y: height + 10,
        targetY: Math.random() * (height * 0.36) + height * 0.14,
        vy: -(Math.random() * 4 + 7.5),
        heart: Math.random() > 0.62,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    // Immediate opening salute
    spawnBurst(width * 0.32, height * 0.28, false);
    spawnBurst(width * 0.68, height * 0.26, true);

    const loop = () => {
      ctx.fillStyle = 'rgba(4, 3, 12, 0.2)';
      ctx.fillRect(0, 0, width, height);

      launchTimer += 1;
      if (launchTimer % 46 === 0 && rockets.length < 4) {
        launchRocket();
      }

      rockets = rockets.filter((r) => {
        r.y += r.vy;
        ctx.save();
        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY) {
          spawnBurst(r.x, r.y, r.heart);
          return false;
        }
        return true;
      });

      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.99;
        p.alpha -= p.decay;

        if (p.alpha <= 0) return false;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      rafId = window.requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2,
        pointerEvents: 'none',
      }}
    />
  );
}
