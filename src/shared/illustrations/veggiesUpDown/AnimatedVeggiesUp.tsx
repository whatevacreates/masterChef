
'use client';
import React, { useRef } from 'react';
import VeggiesSVG from './VeggiesSVGUp';
import { useVeggiesAnimation } from './UseVeggiesAnimationUp';

type Props = {
  className?: string;
  strokeWidth?: number;
  amplitudeY?: number;   // how far it moves (px)
  duration?: number;     // speed per half-cycle (sec)
  offsetY?: number;      // fine vertical nudge after centering (px)
};

export default function AnimatedVeggiesUp({
  className = 'w-full h-auto text-black',
  strokeWidth = 2,
  amplitudeY = 10,
  duration = 1.6,
  offsetY = 0,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useVeggiesAnimation(ref, { amplitudeY, duration, offsetY });

  return <VeggiesSVG svgRef={ref} className={className} strokeWidth={strokeWidth} />;
}
