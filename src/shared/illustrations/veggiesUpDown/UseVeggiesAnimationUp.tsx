'use client';
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';

export type VeggiesConfig = {
  amplitudeY?: number;      // px travel from center
  duration?: number;        // seconds per leg (up or down)
  offsetY?: number;         // base Y after centering (fine-tune)
  centerInViewBox?: boolean;
  ease?: string;
};

export function useVeggiesAnimation(
  ref: RefObject<SVGSVGElement | null>,
  {
    amplitudeY = 20,
    duration = 1.6,
    offsetY = 0,
    centerInViewBox = true,
    ease = 'sine.inOut',
  }: VeggiesConfig = {}
) {
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const group = svg.querySelector('[data-part="veggies"]') as SVGGElement | null;
    if (!group) return;

    group.style.transformBox = 'view-box';
    group.style.transformOrigin = '50% 50%';
    group.style.willChange = 'transform,opacity';

    // Center once so the ring stays put
    let baseX = 0, baseY = 0;
    if (centerInViewBox) {
      const vb = svg.viewBox.baseVal;
      const bbox = group.getBBox();
      const cx = vb.x + vb.width  / 2;
      const cy = vb.y + vb.height / 2;
      const gx = bbox.x + bbox.width  / 2;
      const gy = bbox.y + bbox.height / 2;
      baseX = cx - gx;
      baseY = cy - gy;
    }
    baseY += offsetY;

    const ctx = gsap.context(() => {
      // reset any previous rotation
      gsap.set(group, { x: baseX, y: baseY, rotate: 0 });

      gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease } })
        .to(group, { y: baseY - amplitudeY, duration, overwrite: true })
        .to(group, { y: baseY + amplitudeY, duration });
    }, svg);

    return () => ctx.revert();
  }, [ref, amplitudeY, duration, offsetY, centerInViewBox, ease]);
}
