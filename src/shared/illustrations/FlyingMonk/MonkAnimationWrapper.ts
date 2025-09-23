'use client';
import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export function MonkAnimationWrapper(
  ref: React.RefObject<SVGSVGElement>,
  {
    amplitudeY = 14,   // how far it moves (px)
    wobbleDeg  = 2,    // tiny rotation (deg)
    duration   = 1.8,  // speed (sec per half-cycle)
  } = {}
) {
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const monk = svg.querySelector('[data-entity="monk"]') as SVGGElement | null;
      if (!monk) return;

      monk.style.transformBox = 'fill-box';
      monk.style.transformOrigin = '50% 50%';
      monk.style.willChange = 'transform';

      gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
        .to(monk, { y: -amplitudeY, rotate:  wobbleDeg, duration })
        .to(monk, { y:  amplitudeY, rotate: -wobbleDeg, duration });
    }, ref);

    return () => ctx.revert();
  }, [ref, amplitudeY, wobbleDeg, duration]);
}
