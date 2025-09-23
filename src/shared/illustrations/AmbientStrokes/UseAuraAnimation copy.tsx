'use client';
import { useLayoutEffect } from 'react';
import gsap from 'gsap';

type Range<T extends number = number> = [T, T];

export type AuraConfig = {
  amplitudeY?: Range;   // px, up/down travel
  scaleY?: Range;       // squeeze/elongate
  opacity?: Range;      // fade band
  duration?: Range;     // seconds per leg
  stagger?: number;     // phase offset per element
};

export function useAuraAnimation(
  ref: React.RefObject<SVGSVGElement>,
  cfg: AuraConfig = {}
) {
  const {
    amplitudeY = [6, 16],
    scaleY     = [0.9, 1.1],
    opacity    = [0.6, 1],
    duration   = [1.6, 2.6],
    stagger    = 0.07,
  } = cfg;

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const strokes = Array.from(svg.querySelectorAll<SVGPathElement>('[data-entity="stroke"]'));
      if (strokes.length === 0) return;

      strokes.forEach(el => {
        el.style.transformBox = 'fill-box';
        el.style.transformOrigin = '50% 50%';
        el.style.willChange = 'transform,opacity';
      });

      if (prefersReduced) {
        gsap.set(strokes, { y: 0, scaleY: 1, opacity: 1 });
        return;
      }

      strokes.forEach((el, i) => {
        const dur = gsap.utils.random(duration[0], duration[1], 0.05, true);
        const dy  = gsap.utils.random(amplitudeY[0], amplitudeY[1], 1, true);
        const sy  = gsap.utils.random(scaleY[0], scaleY[1], 0.01, true);
        const op  = gsap.utils.random(opacity[0], opacity[1], 0.01, true);

        gsap.timeline({
          repeat: -1,
          yoyo: true,
          defaults: { ease: 'sine.inOut' },
          delay: i * stagger,
        })
        .to(el, { y: -dy, scaleY: sy, opacity: op, duration: dur })
        .to(el, { y:  dy, scaleY: 1 / sy, opacity: 1, duration: dur });
      });
    }, ref);

    return () => ctx.revert();
  }, [ref, amplitudeY, scaleY, opacity, duration, stagger]);
}
