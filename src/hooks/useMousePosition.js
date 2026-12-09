import { useEffect, useState } from 'react';

/**
 * Lightweight, zero-re-render pointer tracking singleton.
 * Subscribers receive normalized (-1 to 1) and pixel coordinates inside a shared rAF loop.
 * Automatically disables interactive mouse effects on touch / coarse-pointer devices.
 */

const pointerState = {
  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
  y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
  nx: 0,
  ny: 0,
  active: false,
};

const listeners = new Set();
let refCount = 0;
let rafId = null;
let needsNotify = false;

function detectTouchDevice() {
  if (typeof window === 'undefined') return true;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
  return Boolean(coarse && noHover);
}

function flushLoop() {
  if (needsNotify) {
    needsNotify = false;
    listeners.forEach((cb) => cb(pointerState));
  }
  if (refCount > 0) {
    rafId = window.requestAnimationFrame(flushLoop);
  } else {
    rafId = null;
  }
}

function handlePointerMove(event) {
  if (event.pointerType === 'touch') return;
  const w = window.innerWidth || 1;
  const h = window.innerHeight || 1;
  pointerState.x = event.clientX;
  pointerState.y = event.clientY;
  pointerState.nx = (event.clientX / w - 0.5) * 2;
  pointerState.ny = (event.clientY / h - 0.5) * 2;
  pointerState.active = true;
  needsNotify = true;
}

function handlePointerLeave() {
  pointerState.active = false;
  needsNotify = true;
}

export function subscribePointer(callback) {
  listeners.add(callback);
  if (refCount === 0 && typeof window !== 'undefined') {
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(flushLoop);
  }
  refCount += 1;

  return () => {
    listeners.delete(callback);
    refCount = Math.max(0, refCount - 1);
    if (refCount === 0 && typeof window !== 'undefined') {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(detectTouchDevice);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsTouch(detectTouchDevice());
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isTouch;
}

export function useMousePosition(callback) {
  useEffect(() => {
    if (!callback) return undefined;
    return subscribePointer(callback);
  }, [callback]);
}
