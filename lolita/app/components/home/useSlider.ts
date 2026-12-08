import { useCallback, useEffect, useRef, useState } from 'react';

export const SLIDER_SPEED = 7000;

/** Shared by the hero blocks: current index, autoplay (pauses on hover/focus), swipe handlers. */
export function useSlider(count: number, autoplay: boolean) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const x0 = useRef<number | null>(null);
  const reduce = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const auto = count > 1 && autoplay && !reduce;
  const go = useCallback((i: number) => setCur(((i % Math.max(count, 1)) + count) % Math.max(count, 1)), [count]);

  useEffect(() => {
    if (!auto || paused) return;
    const t = setTimeout(() => go(cur + 1), SLIDER_SPEED);
    return () => clearTimeout(t);
  }, [auto, paused, cur, go]);

  const handlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onTouchStart: (e: { touches: ArrayLike<{ clientX: number }> }) => { x0.current = e.touches[0].clientX; },
    onTouchEnd: (e: { changedTouches: ArrayLike<{ clientX: number }> }) => {
      if (x0.current === null) return;
      const dx = e.changedTouches[0].clientX - x0.current;
      x0.current = null;
      const rtl = document.documentElement.dir === 'rtl';
      if (Math.abs(dx) > 48) go(cur + ((dx < 0) !== rtl ? 1 : -1));
    },
  };
  return { cur, go, auto, paused, handlers };
}
