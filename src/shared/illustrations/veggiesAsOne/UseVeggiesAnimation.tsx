'use client';
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';

export type VeggiesConfig = {
  rotateDegPerSec?: number;   // 360 / duration
  centerInViewBox?: boolean;  // auto-center the group before spinning
};

export function useVeggiesAnimation(
  ref: RefObject<SVGSVGElement | null>,
  { rotateDegPerSec = 12, centerInViewBox = true }: VeggiesConfig = {}
) {
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const group = svg.querySelector('[data-part="veggies"]') as SVGGElement | null;
    if (!group) return;

    // Prep: rotate around the SVG viewBox center (not the group bbox).
    group.style.transformBox = 'view-box';
    group.style.transformOrigin = '50% 50%';
    group.style.willChange = 'transform';

    // 1) put the group into the exact center once
    if (centerInViewBox) {
      const vb = svg.viewBox.baseVal;
      const bbox = group.getBBox();
      const cx = vb.x + vb.width / 2;
      const cy = vb.y + vb.height / 2;
      const gx = bbox.x + bbox.width / 2;
      const gy = bbox.y + bbox.height / 2;
      // move group’s center -> viewBox center
      gsap.set(group, { x: cx - gx, y: cy - gy });
    } else {
      // lock any stray translations
      gsap.set(group, { x: 0, y: 0 });
    }

    // 2) rotate only (no bobbing)
    const spinDur = 360 / Math.abs(rotateDegPerSec); // seconds / full turn

    const ctx = gsap.context(() => {
      gsap.to(group, { rotate: '+=360', duration: spinDur, ease: 'none', repeat: -1 });
    }, svg);

    return () => ctx.revert();
  }, [ref, rotateDegPerSec, centerInViewBox]);
}
