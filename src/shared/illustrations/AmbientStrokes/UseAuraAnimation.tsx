'use client';
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';

export type AuraConfig = {
  amplitudeY?: number; // px up/down
  duration?: number;   // seconds per leg
  offsetY?: number;    // base Y offset
};

export function useAuraAnimation(
  ref: RefObject<SVGSVGElement | null>,
  { amplitudeY = 12, duration = 1.6, offsetY = 0 }: AuraConfig = {}
) {
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const aura = svg.querySelector('[data-part="aura"]') as SVGGElement | null;
    if (!aura) return;

    // prep for crisp, GPU-friendly transforms
    aura.style.transformBox = 'fill-box';
    aura.style.transformOrigin = '50% 50%';
    aura.style.willChange = 'transform';

    const ctx = gsap.context(() => {
      gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
        .to(aura, { y: offsetY - amplitudeY, duration })
        .to(aura, { y: offsetY + amplitudeY, duration });
    }, svg);

    return () => ctx.revert();
  }, [ref, amplitudeY, duration, offsetY]);
}
