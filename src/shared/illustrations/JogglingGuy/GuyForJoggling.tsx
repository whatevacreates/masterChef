// app/components/GuyForJoggling.tsx
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  className?: string;           // e.g. "w-72 h-auto"
  stroke?: string;              // CSS color (defaults to currentColor)
  strokeWidth?: number;         // defaults to 2
  speed?: number;               // animation speed multiplier (1 = default)
};

export default function GuyForJoggling({
  className = "w-72 h-auto",
  stroke = "currentColor",
  strokeWidth = 2,
  speed = 1,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!svgRef.current || reduce) return;

    const ctx = gsap.context(() => {
      const base = 1 / Math.max(0.2, speed);

      // whole-guy gentle float
      gsap.to("#guy", {
        y: -8,
        duration: 2.4 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // arm sway (slight)
      gsap.to("#armsLeft", {
        rotation: -3,
        transformOrigin: "10% 35%",
        duration: 2.2 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to("#armsRight", {
        rotation: 3,
        transformOrigin: "90% 35%",
        duration: 2.2 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.1,
      });

      // headband bounce + tiny head nod
      gsap.to("#head", {
        y: -2,
        duration: 1.4 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to("#headband", {
        scaleY: 1.06,
        transformOrigin: "50% 40%",
        duration: 1.4 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.1,
      });

      // subtle belly/breath
      gsap.to("#torso", {
        scaleY: 1.015,
        transformOrigin: "50% 60%",
        duration: 3.2 * base,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, svgRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 114.24 78.83"
      className={className}
      aria-label="Floating monk chef doodle"
    >
      {/* group everything so we can float the whole character */}
      <g id="guy" fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}>
        {/* HEAD + BAND */}
        <g id="head">
          {/* face oval */}
          <path d="M64.72,17.4c.16,3.9-1.23,8-4.01,10.17s-6.92,1.93-9.13-.99c-1.13-1.48-1.69-3.48-1.78-5.46s0-3.56.48-5.47" />
          {/* headband (kept separate so we can bounce it) */}
          <g id="headband">
            <path d="M54.24,15.47c5.78.94,11.29.92,12.07-.15.7-.96.7-3.48.95-4.61.39-1.71-.1-2.62-1.88-2.71-3.24-.16-6.56-.19-9.76-.78-1.06-.19-3.34-.4-4.42-.04s-1.63,4.31-1.63,5.38c0,2.38,2.1,2.48,4.67,2.89Z" />
          </g>
          {/* cap/top line */}
          <path d="M52.31,6.79c.49-3.03,2.82-5.4,5.85-5.75,1.83-.21,3.7.41,5.1,1.61,1.43,1.22,2.66,3.09,1.89,5.04" />
        </g>

        {/* ARMS + SHOULDERS */}
        <g id="armsLeft">
          <path d="M49.62,27.72c-5.46.7-10.61,3.03-15.49,5.76s-9.22,5.55-14.8,5.98c-2.08.16-4.58-.3-5.46-2.42-.75-1.8.05-3.91.99-5.6,2.36-4.27,6.28-7.33,8.85-11.46s3.38-12.62-3.67-10.42c-7.46,2.33-13.98,12.66-17.12,20.14-2.24,5.33-2.97,11.88.3,16.91,3.09,4.76,8.37,7.6,13.33,9.07,5.43,1.61,12.64,3.13,18.2,1.73" />
          <path d="M34.95,51.05c.22,4.12-.11,8.24-.44,12.36-.32,3.99-.64,7.99-.97,11.98" />
        </g>

        <g id="armsRight">
          <path d="M61.6,28.54c5.8.7,11.27,3.03,16.46,5.76s9.79,5.55,15.72,5.98c2.21.16,4.86-.3,5.8-2.42.8-1.8-.06-3.91-1.05-5.6-2.51-4.27-6.67-7.33-9.4-11.46s-3.59-12.62,3.9-10.42c7.93,2.33,14.85,12.66,18.19,20.14,2.38,5.33,3.15,11.88-.32,16.91-3.29,4.76-8.89,7.6-14.15,9.07-5.76,1.61-13.42,3.13-19.33,1.73" />
          <path d="M76.82,50.78c-.22,4.12.11,8.24.44,12.36.32,3.99.64,7.99.97,11.98" />
        </g>

        {/* TORSO + details */}
        <g id="torso">
          <path d="M46.53,50.98c-.27,4.27-.31,8.55-.11,12.82,2.84-1.58,5.85-2.85,8.97-3.78-.23-1.28-.46-2.56-.7-3.85-1.41.58-2.81,1.19-4.2,1.82-.06-.97-.13-1.94-.19-2.91,1.25-.56,2.49-1.11,3.74-1.67,0-.95,0-1.9.01-2.85-1.55.4-3.1.8-4.65,1.19-.21-.72-.28-1.47-.22-2.22.9.13,1.75-.35,2.53-.81.69-.41,1.41-.85,1.83-1.55s.39-1.71-.26-2.19c-.59-.43-1.41-.25-2.11-.06-1.83.51-3.66,1.02-5.49,1.52" />
          <path d="M58.44,48.61c.38,3.54.52,7.1.42,10.66l2.47.4c-.22-2.23.04-4.5.76-6.62l1.47,2.91c.13.26.28.54.54.69.57.33,1.25-.14,1.73-.59,0,3.2.17,6.4.53,9.58.82.31,1.59.73,2.3,1.24.13-5.46.19-10.93.19-16.39,0-.56-.18-1.3-.74-1.29-.22,0-.41.15-.59.29-.73.58-1.47,1.15-2.2,1.73-.13.1-.28.21-.45.22-.25,0-.43-.22-.58-.42-1.27-1.74-2.53-3.48-3.8-5.21" />
          <path d="M59.78,72.46c1.38-1.77,3.34-3.07,5.5-3.65.75.57,1.49,1.14,2.24,1.71-1.4,2.73-3.48,5.1-6,6.85-.31.22-.65.43-1.02.45-.36.02-.71-.14-1.04-.29-2.78-1.3-5.56-2.61-8.35-3.91-2.29-1.07-6.13-1.74-3.81-4.72,3.25-4.19,11.59,4.7,12.49,3.55Z" />
          <path d="M57.55,63.35l-1.61,1.54c-.19.18-.39.38-.42.64-.08.61.73.9,1.34.96.63.06,1.27.13,1.9.19.19.02.39.04.57-.01.23-.06.42-.23.6-.39.64-.57,1.27-1.15,1.91-1.72-.51-.6-1.38-.87-2.15-.67.06.3.11.6.17.9" />
        </g>
      </g>
    </svg>
  );
}
