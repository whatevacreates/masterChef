'use client';
import React, { useRef } from 'react';
import VeggiesSVG from './VeggiesSVG';
import { useVeggiesAnimation } from './UseVeggiesAnimation';

type Props = {
  className?: string;
  strokeWidth?: number;
  rotateDegPerSec?: number;
  bobAmplitude?: number;
  bobDuration?: number;
};

export default function AnimatedVeggies({
  className = 'w-full h-auto text-black',
  strokeWidth = 2,
  rotateDegPerSec = 12, // slow spin
  bobAmplitude = 8,     // px
  bobDuration = 1.8,    // sec per leg
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useVeggiesAnimation(ref, { rotateDegPerSec, bobAmplitude, bobDuration });

  return <VeggiesSVG svgRef={ref} className={className} strokeWidth={strokeWidth} />;
}
