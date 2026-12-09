import { useEffect, useRef } from 'react';
import { subscribePointer, useIsTouchDevice } from '../../hooks/useMousePosition';

/**
 * Smooth magnetic pull interaction for buttons and CTAs.
 * Uses direct DOM transform with rAF-safe pointer listener; disabled on touch & reduced motion.
 */
export default function MagneticEffect({ children, strength = 0.28, disabled = false, className = '' }) {
  const ref = useRef(null);
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch || disabled) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let hovering = false;
    let rafId = null;

    const unsubscribe = subscribePointer((ptr) => {
      if (!hovering) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      targetX = Math.max(-10, Math.min(10, (ptr.x - centerX) * strength));
      targetY = Math.max(-10, Math.min(10, (ptr.y - centerY) * strength));
    });

    const onEnter = () => {
      hovering = true;
    };

    const onLeave = () => {
      hovering = false;
      targetX = 0;
      targetY = 0;
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (Math.abs(currentX) > 0.05 || Math.abs(currentY) > 0.05 || hovering) {
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      } else {
        el.style.transform = 'translate3d(0px, 0px, 0)';
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      el.style.transform = '';
    };
  }, [isTouch, disabled, strength]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
