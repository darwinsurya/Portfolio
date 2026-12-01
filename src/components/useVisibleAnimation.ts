import { useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

export function useVisibleAnimation(ref: RefObject<Element | null>, draw: (time: number) => void, animated = true) {
  const currentDraw = useRef(draw);
  useLayoutEffect(() => {
    currentDraw.current = draw;
    if (animated && matchMedia('(prefers-reduced-motion: reduce)').matches) draw(0);
  }, [animated, draw]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !animated) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame = 0;
    let last = 0;

    function tick(now: number) {
      if (now - last >= 30) {
        currentDraw.current(now / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      currentDraw.current(reducedMotion.matches ? 0 : performance.now() / 1000);
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reducedMotion.addEventListener('change', sync);
    sync();
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', sync);
      cancelAnimationFrame(frame);
    };
  }, [animated, ref]);
}
