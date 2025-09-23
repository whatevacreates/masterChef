'use client';
import React, { useRef } from 'react';
import AmbientStrokesSVG from './AmbientStrokesSVG';
import { useAuraAnimation } from './UseAuraAnimation';

type Props = {
  className?: string;
  amplitudeY?: number;
  duration?: number;
  offsetY?: number;
  strokeWidth?: number;
};

export default function AnimatedAura({
  className = 'w-full h-auto text-black',
  amplitudeY = 14,
  duration = 1.6,
  offsetY = 0,
  strokeWidth = 2,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  useAuraAnimation(ref, { amplitudeY, duration, offsetY });

  // no forwardRef — we pass the ref via a dedicated prop
  return <AmbientStrokesSVG svgRef={ref} className={className} strokeWidth={strokeWidth} />;
}
