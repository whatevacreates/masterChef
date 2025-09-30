"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** total time before hiding */
  duration?: number;      // default 10s
  /** how far the arrow slides to the right (px) */
  distancePx?: number;    // default 50
  /** visibility threshold to start */
  threshold?: number;     // default 0.25
  /** how many knocks (bounces) */
  knocks?: number;        // default 3
  position?:string;
  width?:number;
  height?:number;
  strokeWidth?:number;
};

export default function SwipeRightHint({
  duration = 10000,
  distancePx = 20,
  threshold = 0.25,
  knocks = 10,
  position = "",
  width = 300,
  height = 200,
  strokeWidth = 7
}: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !playedRef.current) {
          playedRef.current = true;
          setPlaying(true);
          const t = setTimeout(() => setPlaying(false), duration + 250); // + fade buffer
          return () => clearTimeout(t);
        }
      },
      { threshold }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [duration, threshold]);

  if (!playing) return <div ref={hostRef} />;

  return (
    <div
      ref={hostRef}
      className={`pointer-events-none absolute ${position} z-20`}
      style={
        {
          // CSS vars for keyframes
          // @ts-ignore
          "--dist": `${distancePx}px`,
          "--dur": `${duration}ms`,
          "--cycle": `${duration / (knocks || 1)}ms`, // per-bounce time
          "--knocks": knocks,                          // iteration count
        } as React.CSSProperties
      }
    >
      {/* Lightweight arrow: single polyline, round caps/joins */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 26.26 45.53"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block arrow-bounce"
        preserveAspectRatio="xMidYMid meet"
      >
        <polyline
          points="3.5 42.03 22.76 22.76 3.5 3.5"
          fill="none"
          stroke="#fcfbf9"        
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <style jsx>{`
        .arrow-bounce {
          /* Knock 'n' times with a sharper, knock-like ease, then fade */
          animation:
            bounce var(--cycle) ease-in var(--knocks) alternate,
            fadeout 10ms linear var(--dur) forwards;
          will-change: transform, opacity;
        }
        @keyframes bounce {
          from { transform: translateX(0); }
          to   { transform: translateX(var(--dist)); }
        }
        @keyframes fadeout { to { opacity: 0; } }
      `}</style>
    </div>
  );
}
