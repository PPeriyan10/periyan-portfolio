import { useEffect, useRef } from 'react';
import { subscribePointer, useIsTouchDevice } from '../../hooks/useMousePosition';

/**
 * Subtle neural particle starfield canvas with smooth mouse parallax offset.
 */
export default function ParticleBackground({ reducedMotion }) {
  const isTouch = useIsTouchDevice();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 768 ? 26 : 48;
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: 1 + Math.random() * 1.4,
      depth: 0.4 + Math.random() * 0.8,
      hue: Math.random() > 0.35 ? '56, 189, 248' : '139, 92, 246',
    }));

    let targetNx = 0;
    let targetNy = 0;
    let currentNx = 0;
    let currentNy = 0;
    let rafId = null;

    const unsubscribe =
      !isTouch && !reducedMotion
        ? subscribePointer((ptr) => {
            targetNx = ptr.nx;
            targetNy = ptr.ny;
          })
        : () => {};

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      currentNx += (targetNx - currentNx) * 0.05;
      currentNy += (targetNy - currentNy) * 0.05;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }

        const px = n.x + currentNx * 18 * n.depth;
        const py = n.y + currentNy * 18 * n.depth;

        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.hue}, 0.35)`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle static ambient nebula gradients */}
      <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-amber-500/5 blur-[120px]" />
      <div className="absolute inset-0 bg-neural-grid bg-[size:48px_48px] opacity-25" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
