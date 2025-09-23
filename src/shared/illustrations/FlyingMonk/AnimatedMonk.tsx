'use client';
import React, { useRef } from 'react';
import MonkSVG from './MonkSVG';
import { MonkAnimationWrapper } from './MonkAnimationWrapper';

export default function AnimatedMonk({
  className = 'w-30 md:w-56 text-black',
}: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null as unknown as SVGSVGElement);
  MonkAnimationWrapper(ref, { amplitudeY: 14, wobbleDeg: 0, duration: 1.8 });

  // ✅ ref goes to the SVG component, not to this wrapper
  return <MonkSVG ref={ref} className={className} strokeWidth={2} />;
}


