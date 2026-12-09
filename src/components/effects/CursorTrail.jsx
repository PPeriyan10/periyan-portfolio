import { useEffect, useRef } from 'react';
import { subscribePointer, useIsTouchDevice } from '../../hooks/useMousePosition';

/**
 * Pre-renders a soft, multi-lobe feathered Sky Blue smoke puff onto an offscreen canvas.
 */
function createSmokeSprite(rgbCore, rgbMid, rgbEdge) {
  const size = 96;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const lobes = [
    { x: size * 0.5, y: size * 0.5, r: size * 0.45, a: 0.68 },
    { x: size * 0.42, y: size * 0.45, r: size * 0.34, a: 0.42 },
    { x: size * 0.58, y: size * 0.55, r: size * 0.32, a: 0.38 },
  ];

  lobes.forEach((lobe) => {
    const grad = sctx.createRadialGradient(lobe.x, lobe.y, 0, lobe.x, lobe.y, lobe.r);
    grad.addColorStop(0, `rgba(${rgbCore}, ${lobe.a})`);
    grad.addColorStop(0.38, `rgba(${rgbMid}, ${lobe.a * 0.48})`);
    grad.addColorStop(0.72, `rgba(${rgbEdge}, ${lobe.a * 0.14})`);
    grad.addColorStop(1, `rgba(${rgbEdge}, 0)`);

    sctx.fillStyle = grad;
    sctx.beginPath();
    sctx.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2);
    sctx.fill();
  });

  return sprite;
}

/**
 * Pre-renders a crisp 4-point sparkling star with soft radial glow onto an offscreen canvas.
 */
function createStarSprite(coreHex, glowRgb) {
  const size = 48;
  const half = size / 2;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  // Soft outer star halo
  const halo = sctx.createRadialGradient(half, half, 0, half, half, half * 0.85);
  halo.addColorStop(0, `rgba(${glowRgb}, 0.72)`);
  halo.addColorStop(0.35, `rgba(${glowRgb}, 0.22)`);
  halo.addColorStop(1, `rgba(${glowRgb}, 0)`);
  sctx.fillStyle = halo;
  sctx.beginPath();
  sctx.arc(half, half, half * 0.85, 0, Math.PI * 2);
  sctx.fill();

  // Sharp 4-point sparkle diamond
  const outer = half * 0.78;
  const inner = half * 0.16;
  sctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4;
    const radius = i % 2 === 0 ? outer : inner;
    const x = half + Math.cos(angle) * radius;
    const y = half + Math.sin(angle) * radius;
    if (i === 0) sctx.moveTo(x, y);
    else sctx.lineTo(x, y);
  }
  sctx.closePath();
  sctx.fillStyle = coreHex;
  sctx.fill();

  return sprite;
}

/**
 * Combined Sky Blue Smoke (#38BDF8, #7DD3FC, #BAE6FD) + Sparkling Star Trail
 * behind the mouse cursor using Canvas + requestAnimationFrame.
 * Zero React re-renders; disabled on touch devices and prefers-reduced-motion.
 */
export default function CursorTrail({ reducedMotion }) {
  const isTouch = useIsTouchDevice();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (isTouch || reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    // Sky Blue smoke palette (#BAE6FD, #7DD3FC, #38BDF8)
    const smokeSprites = [
      createSmokeSprite('186, 230, 253', '125, 211, 252', '56, 189, 248'),
      createSmokeSprite('125, 211, 252', '56, 189, 248', '56, 189, 248'),
    ];

    // Sparkling star palette (White & Light Cyan-Blue)
    const starSprites = [
      createStarSprite('#FFFFFF', '186, 230, 253'),
      createStarSprite('#E0F2FE', '125, 211, 252'),
      createStarSprite('#BAE6FD', '56, 189, 248'),
    ];

    const puffs = [];
    const maxPuffs = 38;
    const stars = [];
    const maxStars = 40;
    let lastX = -100;
    let lastY = -100;
    let rafId = null;

    const unsubscribe = subscribePointer((ptr) => {
      if (!ptr.active) {
        lastX = -100;
        lastY = -100;
        return;
      }

      if (lastX < 0) {
        lastX = ptr.x;
        lastY = ptr.y;
        return;
      }

      const dx = ptr.x - lastX;
      const dy = ptr.y - lastY;
      const distSq = dx * dx + dy * dy;

      // Spawn only when cursor moves >= 6px
      if (distSq < 36) return;

      const dist = Math.sqrt(distSq);
      const dirX = dx / dist;
      const dirY = dy / dist;
      const speedFactor = Math.min(dist / 24, 1.35);

      lastX = ptr.x;
      lastY = ptr.y;

      // 1. Spawn Sky Blue smoke puff behind the cursor
      puffs.push({
        x: ptr.x - dirX * 7 + (Math.random() - 0.5) * 4,
        y: ptr.y - dirY * 7 + (Math.random() - 0.5) * 4,
        vx: -dirX * (0.26 * speedFactor) + (Math.random() - 0.5) * 0.34,
        vy: -dirY * (0.26 * speedFactor) - 0.14 - Math.random() * 0.16,
        size: 16 + Math.random() * 10,
        maxSize: 44 + Math.random() * 24,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        phase: Math.random() * Math.PI * 2,
        freq: 0.0024 + Math.random() * 0.0018,
        age: 0,
        maxAge: 44 + Math.random() * 20,
        peakAlpha: 0.11 + Math.random() * 0.05,
        sprite: smokeSprites[Math.random() > 0.45 ? 0 : 1],
      });

      if (puffs.length > maxPuffs) {
        puffs.shift();
      }

      // 2. Spawn 1-2 sparkling stars above & around the smoke path
      const starCount = dist > 20 ? 2 : 1;
      for (let s = 0; s < starCount; s += 1) {
        const spread = 10 + Math.random() * 12;
        stars.push({
          x: ptr.x - dirX * (4 + Math.random() * 8) + (Math.random() - 0.5) * spread,
          y: ptr.y - dirY * (4 + Math.random() * 8) + (Math.random() - 0.5) * spread,
          vx: -dirX * 0.18 + (Math.random() - 0.5) * 0.45,
          vy: -dirY * 0.18 - 0.12 + (Math.random() - 0.5) * 0.35,
          baseSize: 7 + Math.random() * 9,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.035,
          phase: Math.random() * Math.PI * 2,
          twinkleFreq: 0.012 + Math.random() * 0.014,
          age: 0,
          maxAge: 30 + Math.random() * 22,
          peakAlpha: 0.58 + Math.random() * 0.36,
          sprite: starSprites[Math.floor(Math.random() * starSprites.length)],
        });

        if (stars.length > maxStars) {
          stars.shift();
        }
      }
    });

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Layer 1: Soft flowing Sky Blue smoke
      for (let i = puffs.length - 1; i >= 0; i -= 1) {
        const p = puffs[i];
        p.age += 1;

        if (p.age >= p.maxAge) {
          puffs.splice(i, 1);
          continue;
        }

        const t = p.age / p.maxAge;
        p.vx = p.vx * 0.985 + Math.sin(now * p.freq + p.phase) * 0.024;
        p.vy = p.vy * 0.985 + Math.cos(now * p.freq * 0.85 + p.phase) * 0.016 - 0.004;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        const currentSize = p.size + (p.maxSize - p.size) * Math.pow(t, 0.72);
        const fadeIn = Math.min(t / 0.16, 1);
        const fadeOut = Math.pow(1 - t, 1.6);
        const alpha = p.peakAlpha * fadeIn * fadeOut;

        if (alpha <= 0.002) continue;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(p.sprite, -currentSize / 2, -currentSize / 2, currentSize, currentSize);
        ctx.restore();
      }

      // Layer 2: Sparkling stars above & around the smoke
      for (let i = stars.length - 1; i >= 0; i -= 1) {
        const st = stars[i];
        st.age += 1;

        if (st.age >= st.maxAge) {
          stars.splice(i, 1);
          continue;
        }

        const t = st.age / st.maxAge;
        st.x += st.vx;
        st.y += st.vy;
        st.vx *= 0.98;
        st.vy *= 0.98;
        st.rotation += st.vRot;

        const twinkle = 0.58 + 0.42 * Math.sin(now * st.twinkleFreq + st.phase);
        const fadeIn = Math.min(t / 0.12, 1);
        const fadeOut = Math.pow(1 - t, 1.45);
        const alpha = st.peakAlpha * twinkle * fadeIn * fadeOut;
        const size = st.baseSize * (0.72 + 0.38 * twinkle) * (1 - t * 0.28);

        if (alpha <= 0.01) continue;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(st.x, st.y);
        ctx.rotate(st.rotation);
        ctx.drawImage(st.sprite, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden="true"
    />
  );
}
