"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  duration?: number;       // ms total life
  threshold?: number;
  knocks?: number;         // swings (loops)
  position?: string;       // e.g. "bottom-8 right-8"
  width?: number;
  height?: number;
  angleDeg?: number;       // rotation amplitude
  distancePx?: number;     // slight x slide
  originXPercent?: number; // pivot (wrist)
  originYPercent?: number;
};

export default function SwipeRightHint({
  duration = 4000,
  threshold = 0.25,
  knocks = 3,
  position = "",
  width = 176,
  height = 202,
  angleDeg = -20,
  distancePx = -40,
  originXPercent = 40,
  originYPercent = 80,
}: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);


  const [playing, setPlaying] = useState(false);
  const playedRef = useRef(false);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !playedRef.current) {
        playedRef.current = true;
        setPlaying(true);
        const t = setTimeout(() => setPlaying(false), duration + 250);
        return () => clearTimeout(t);
      }
    }, { threshold });
    io.observe(node);
    return () => io.disconnect();
  }, [duration, threshold]);

  if (!playing) return <div ref={hostRef} />;

  const cycle = duration / (knocks || 1);

  const PAD = 24; 
  return (
    <div
      ref={hostRef}
      className={`pointer-events-none absolute z-20 ${position} text-black`} // color via currentColor
    >
      <svg
        width={width}
        height={height}
        viewBox={`${-PAD} ${-PAD} ${175.89 + PAD * 2} ${202.31 + PAD * 2}`}
        className="block"
        // Inline animation; pivot at wrist; RIGHTWARD sweep
        style={{
          transformBox: "fill-box",
          transformOrigin: `${originXPercent}% ${originYPercent}%`, // X then Y
          animation: [
            `swipe ${cycle}ms  ease-in-out ${knocks} both`,
            `fadeout 180ms linear ${duration}ms forwards`,
          ].join(", "),
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M148.71,59.87c-3.43-9.43-13.96-14.34-23.4-10.91l-2.66.97c-2.2.8-4.13,2-5.79,3.46-4.85-4.11-11.7-5.61-18.07-3.29l-2.66.97c-2.2.8-4.13,2-5.79,3.46-4.85-4.11-11.7-5.61-18.07-3.29l-2.66.97c-2.31.84-4.34,2.11-6.06,3.68l-15.98-43.89C44.14,2.57,33.62-2.34,24.18,1.1l-2.66.97c-9.43,3.43-14.34,13.96-10.91,23.4l34.82,95.66-15.6-10.27c-8.38-5.52-19.76-3.18-25.28,5.2l-1.56,2.36c-5.52,8.38-3.18,19.76,5.2,25.28l72.05,47.45c14.33,10.82,33.68,14.45,51.72,7.89l7.99-2.91c27.6-10.05,42.26-40.37,33.32-68.11-.18-.89-.4-1.78-.72-2.66l-23.83-65.49Z"
          fill="#5b9dc7"
          stroke="#e6f3fb"
          strokeWidth={10}
        />
        <style>{`
          @keyframes swipe {
            0%   { transform: rotate(0deg) translateX(0); }
            30%  { transform: rotate(${angleDeg}deg) translateX(${distancePx}px); }  /* → right */
            46%  { transform: rotate(${angleDeg}deg) translateX(${distancePx}px); } 
            76%  { transform: rotate(0deg) translateX(0); }
            100% { transform: rotate(0deg) translateX(0); }                          /* brief reset */
          }
          @keyframes fadeout { to { opacity: 0; } }
        `}</style>
      </svg>
    </div>
  );
}

