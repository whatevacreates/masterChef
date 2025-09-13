"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";


type Props = {
  speed?: number;        // px/s
  bob?: number;          // vertical swell amplitude
  className?: string;    // Tailwind color/z
  thickness?: number;    // stroke width
  height?: number;       // container height
};

export default function WaveOcean({
  speed = 60,
  bob = 0,
  className = "",
  thickness = 20,
  height = 60,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState(4);

  // 1) unit tile size + exact path
  const W = 1500.41;
  const H = 68.48;
  const d =
    "M10,11.24C87.82.78,141.52,62.83,216,58.24c52.32-3.23,95.31-42.01,151-47,72.9-6.54,92.84,13.94,154,36,92.21,33.26,134.75-21.19,211.34-34.33,8.44-1.45,17.29-2.39,26.66-2.67,0,0,6.23-.49,17.42.9,60.16,7.48,108.19,50.98,170.98,47.1,52.32-3.23,95.31-42.01,151-47,72.9-6.54,92.84,13.94,154,36,102.37,36.93,143.52-34.25,238-37";

  // 2) expand clip so thick stroke isn't chopped
  const clipY = -thickness / 2;
  const clipH = H + thickness;
  const autoHeight = Math.max(H, thickness + 16);

  // 3) auto-calc how many tiles are needed (new “tails”)
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width || 0;
      const needed = Math.ceil(w / W) + 2; // cover viewport + one on each side
      setTiles(Math.max(needed, 4));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 4) continuous tween with modifiers (wrap-in-range)
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;

      const track = ref.current?.querySelector<SVGGElement>('g[data-track]');
      if (!track) return;

      const duration = W / speed;                   // seconds to travel one tile
      const wrapX = gsap.utils.wrap(-W, 0);         // keep x in [-W, 0)

      gsap.set(track, { x: 0 });
      gsap.to(track, {
        x: `-=${W}`,                                // move left by exactly one tile
        duration,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: (x) => `${wrapX(parseFloat(x))}`,      // ← continuity (glued tiles)
        },
      });

      if (bob > 0) {
        gsap.to(track, {
          y: bob,
          scaleY: 1.02,
          transformOrigin: "50% 50%",
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [speed, bob, thickness]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: "100%", height: height ?? autoHeight }}
      aria-hidden
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="currentColor"
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block w-full"
        style={{ vectorEffect: "non-scaling-stroke" as any }}
      >
        <defs>
          <clipPath id="waveClip">
            <rect x="0" y={clipY} width={W} height={clipH} />
          </clipPath>
          <symbol id="waveUnit" viewBox={`0 0 ${W} ${H}`}>
            <path d={d} />
          </symbol>
        </defs>

        {/* 5) the “tails”: enough tiles to cover viewport continuously */}
        <g data-track clipPath="url(#waveClip)">
          {Array.from({ length: tiles }, (_, i) => (
            <use key={i} href="#waveUnit" transform={`translate(${(i - 1) * W} 0)`} />
          ))}
        </g>
      </svg>
    </div>
  );
}
