'use client';
import React, { useMemo, type ComponentProps } from 'react';

type Props = Omit<ComponentProps<'svg'>, 'ref'> & {
  strokeWidth?: number;
  /** attach the actual ref here (works on React 18 & 19) */
  svgRef?: React.Ref<SVGSVGElement>;
};

export default function AmbientStrokesSVG({
  className,
  strokeWidth = 2,
  svgRef,
  ...rest
}: Props) {
  const common = useMemo(
    () => ({
      fill: 'none',
      stroke: 'currentColor',
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
      strokeWidth,
      vectorEffect: 'non-scaling-stroke' as const,
    }),
    [strokeWidth]
  );

  return (
    <svg
      ref={svgRef}
      {...rest}
      className={['h-auto', className].filter(Boolean).join(' ')}
      viewBox="0 0 93.37 169.83"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ambient strokes"
    >
      <g data-part="aura">
        <path data-entity="stroke" d="M1,94c.36-12.35,1.33-24.58.73-35.6" {...common}/>
        <path data-entity="stroke" d="M91.45,112.89c.36-12.35,1.33-24.58.73-35.6" {...common}/>
        <path data-entity="stroke" d="M72.2,158.66c.36-12.35,1.33-24.58.73-35.6" {...common}/>
        <path data-entity="stroke" d="M33.36,133.59c.28,5.94,6.04,11.05,11.97,10.63" {...common}/>
        <path data-entity="stroke" d="M60.9,137.59c.2,10.41.12,20.83-.26,31.24" {...common}/>
        <path data-entity="stroke" d="M53.51,1l.91,27.61" {...common}/>
      </g>
    </svg>
  );
}
