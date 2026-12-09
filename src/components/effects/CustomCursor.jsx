import { useEffect, useRef } from 'react';
import { subscribePointer, useIsTouchDevice } from '../../hooks/useMousePosition';

/**
 * High-performance custom glowing cursor driven by requestAnimationFrame + direct DOM transforms.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CustomCursor({ reducedMotion }) {
  const isTouch = useIsTouchDevice();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (isTouch || reducedMotion) {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let isVisible = false;
    let isInteractive = false;
    let rafId = null;

    const unsubscribe = subscribePointer((ptr) => {
      targetX = ptr.x;
      targetY = ptr.y;
      isVisible = ptr.active;
    });

    const handleOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      isInteractive = Boolean(
        target.closest('a, button, [role="button"], input, textarea, [data-cursor="pointer"]')
      );
    };

    window.addEventListener('pointerover', handleOver, { passive: true });

    const render = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          isInteractive ? 0.65 : 1
        })`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          isInteractive ? 1.45 : 1
        })`;
        ringRef.current.style.borderColor = isInteractive
          ? 'rgba(245, 158, 11, 0.75)'
          : 'rgba(56, 189, 248, 0.55)';
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointerover', handleOver);
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-sky-400/55 bg-sky-400/5 opacity-0 shadow-[0_0_20px_rgba(56,189,248,0.22)] transition-[border-color,width,height] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-sky-300 opacity-0 shadow-[0_0_12px_rgba(56,189,248,0.9)] will-change-transform"
      />
    </div>
  );
}
