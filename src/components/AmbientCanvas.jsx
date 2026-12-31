import { useEffect, useRef } from 'react';

export default function AmbientCanvas({ intensity = 'normal' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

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

    const starCount = intensity === 'high' ? 110 : 75;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.7 + 0.4,
      twinkle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.006,
      hue: Math.random() > 0.72 ? '#ffd9a0' : Math.random() > 0.4 ? '#ffcee2' : '#ffffff',
    }));

    const floaters = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 6,
      vy: -(Math.random() * 0.28 + 0.12),
      vx: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.28 + 0.08,
      drift: Math.random() * Math.PI * 2,
      isHeart: Math.random() > 0.35,
    }));

    const drawHeart = (x, y, size, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 14, size / 14);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ff85b5';
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.bezierCurveTo(-8, -4, -14, 4, 0, 14);
      ctx.bezierCurveTo(14, 4, 8, -4, 0, 4);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.twinkle += s.speed;
        const opacity = 0.28 + ((Math.sin(s.twinkle) + 1) / 2) * 0.62;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = s.hue;
        ctx.shadowColor = s.hue;
        ctx.shadowBlur = s.r * 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i];
        f.drift += 0.01;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.drift) * 0.16;

        if (f.y < -30) {
          f.y = height + 30;
          f.x = Math.random() * width;
        }
        if (f.x < -30) f.x = width + 30;
        if (f.x > width + 30) f.x = -30;

        if (f.isHeart) {
          drawHeart(f.x, f.y, f.size, f.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = f.alpha * 0.85;
          ctx.fillStyle = '#f4b898';
          ctx.shadowColor = '#f4b898';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 0.34, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
