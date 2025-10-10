"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  className?: string;
  total?: number;   // full cycle (seconds) – each item gets total/4
  amp?: number;
       // slide distance in px along the arc/tangent
};

export default function VeggiesWaveOrdered({
  className = "w-[520px] h-auto",
  total = 8,
  amp = 4,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    // --- groups already present (in your original SVG) ---
    const rawGroups = svg.querySelectorAll(":scope > g");
    let burger = rawGroups[0] as SVGGElement | undefined;
    let taco   = rawGroups[1] as SVGGElement | undefined;
    let carrot = rawGroups[2] as SVGGElement | undefined;

    // --- wrap the strawberry pieces at runtime (no source change) ---
    let strawberry = svg.querySelector("#strawberry-group") as SVGGElement | null;
    if (!strawberry) {
      const topPaths = svg.querySelectorAll(":scope > path");
      const parts = [
        topPaths[0], // main shape
        topPaths[7], topPaths[8], topPaths[9],
        topPaths[10], topPaths[11], topPaths[12],
      ].filter(Boolean) as SVGPathElement[];

      strawberry = document.createElementNS("http://www.w3.org/2000/svg", "g");
      strawberry.setAttribute("id", "strawberry-group");
      parts.forEach(p => strawberry!.appendChild(p));
      // keep stacking order
      svg.insertBefore(strawberry, rawGroups[0] || null);
      // refresh references after insertion
      const groups = svg.querySelectorAll(":scope > g");
      burger = groups[1] as SVGGElement;
      taco   = groups[2] as SVGGElement;
      carrot = groups[3] as SVGGElement;
    }

    // safety
    if (!strawberry || !burger || !carrot || !taco) return;

    // helper: center of element (used to slide along tangent without breaking layout)
    const centerOf = (el: Element) => {
      const b = (el as SVGGraphicsElement).getBBox();
      return { cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
    };

    // We define a **tangent angle** (deg) per item to match the rainbow flow (L→R).
    // tweak these 4 angles if you want slightly different slants.
    const items = [
      { el: strawberry, angle: 215, idle: 0.65 },
      { el: burger,     angle: 245, idle: 0.65 },
      { el: carrot,     angle: 290, idle: 0.65 },
      { el: taco,       angle: 325, idle: 0.65 },
    ] as const;

    // reset everything to "idle"
    items.forEach(({ el, idle }) =>
      gsap.set(el, { x: 0, y: 0, rotation: 0,  transformOrigin: "50% 50%" })
    );

    // tiniest ambient bob that *doesn’t* change composition
    items.forEach(({ el }, i) => {
      gsap.to(el, {
        yPercent: 10,
        duration: 1.6 + i * 0.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    // one spotlight per item: slide along its tangent (−amp → +amp → −amp)
    const spot = (el: Element, angleDeg: number, slot: number) => {
      const { cx, cy } = centerOf(el);
      const rad = (angleDeg * Math.PI) / 180;
      // parameter going −1..+1..−1; map to delta along tangent
      const state = { s: -1 };
      const tl = gsap.timeline();

      tl.to(el, { opacity: 1, duration: 0.15, ease: "sine.out" }, 0);

      tl.to(state, {
        s: +1,
        duration: slot * 0.5,
        ease: "sine.inOut",
        onUpdate: () => {
          const dx = amp * state.s * Math.cos(rad);
          const dy = amp * state.s * Math.sin(rad);
          gsap.set(el, { x: dx, y: dy, rotation: 3 * Math.sin(state.s * Math.PI) });
        },
      }, 0);

      tl.to(state, {
        s: -1,
        duration: slot * 0.5,
        ease: "sine.inOut",
        onUpdate: () => {
          const dx = amp * state.s * Math.cos(rad);
          const dy = amp * state.s * Math.sin(rad);
          gsap.set(el, { x: dx, y: dy, rotation: 3 * Math.sin(state.s * Math.PI) });
        },
      });

      tl.to(el, { opacity: 0.65, duration: 0.15, ease: "sine.in" }, `>-0.12`);
      return tl;
    };

    // ordered wave: strawberry → burger → carrot → taco
    const duration = total;
    const master = gsap.timeline({ repeat: -1 });
   items.forEach((it) => master.add(spot(it.el, it.angle, duration), 0));
    return () => {
      master.kill();
    };
  }, [total, amp]);

  // === your original SVG goes here, unchanged ===
  return (
    <svg ref={svgRef} viewBox="0 0 122.22 70.35" className={className}>
      <defs>
        <style>{`.cls-1{fill:none;stroke:#5b9dc7;stroke-linecap:round;stroke-linejoin:round;stroke-width:1px;}`}</style>
      </defs>
      {/* -- paste the exact SVG you posted (unchanged) -- */}
      <path className="cls-1" d="M11,26.3c-.32.66-.2,1.33.6,2.29.79.93,1.57,1.87,2.36,2.8,1.05,1.25,1.7,1.77,3.3,1.33,1.6-.44,4.67-1.34,5.56-2.87.59-1-.09-2.46-.61-3.39-.95-1.69-2.47-4.96-4.72-5.1-1.4-.09-2.64.88-3.61,1.78s-2.31,1.99-2.88,3.16Z"/>
      <path className="cls-1" d="M94.37,22.51c.22.23.46.48.76.58s.7.02.84-.27c.14-.28,0-.61-.15-.88-1.49-2.78-3.4-5.3-5.31-7.81-.06-.08-.13-.17-.23-.18-.08,0-.15.04-.22.08-.57.36-1.46.88-1.7,1.56-.31.91.8,1.53,1.43,2.17,1.55,1.57,3.08,3.15,4.59,4.75Z"/>
      <path className="cls-1" d="M56.12,5.5c.04.14.09.28.2.37.12.09.29.07.44.06,4.03-.42,8.09-.55,12.13-.4.02-.79.05-1.58.07-2.37,0-.15,0-.3-.08-.42-.11-.16-.34-.2-.54-.22-2.64-.24-4.18-1.08-6.82-1.33-1.05-.1-4.96-.51-5.81.33-.76.76.17,3.11.4,3.98Z"/>
      <path className="cls-1" d="M6.27,59.29c1.1-.26.46-4.34.4-5.05-.09-1.04-.14-6.11-1.52-6.32-1.17-.18-4.37.94-4.13,2.35.19,1.15.97,2.16,1.54,3.14,1.04,1.77,2.02,3.58,3.11,5.33.27.44.47.58.61.55Z"/>
      <path className="cls-1" d="M70.28,48.26c.52.49,9.28,4.51,10.13,3.32.94-.66,1.65-2.79.72-3.15-1.78-.7-9.09-4.69-10.24-3.79-.67.55-.84,3.4-.61,3.61Z"/>
      <path className="cls-1" d="M102.26,69.22c.06.08.17.17.24.11.02-.02.03-.05.04-.07.68-1.71,1.97-3.67,2.12-5.5-1.3-.05-3.45.06-4.75,0-.24,0-.49-.02-.71.08s-.4.34-.34.57c.15.62,1.1,1.54,1.45,2.05.65.92,1.3,1.84,1.94,2.76Z"/>
      <path className="cls-1" d="M56.66,45.22c0,.06,0,.12.04.17.09.12,1.99-1.03,2.12-1.11,1.72-1.08,1.79-.96,3.64-1.81-.78-1.81-3.67-4.55-4.84-3.22-.8.91-.99,4.88-.96,5.96Z"/>
      <path className="cls-1" d="M15.89,43.97c-.4.32-.74.71-1,1.16-.84,1.42-.88,3.21-.41,4.8s1.41,2.99,2.44,4.27c.93,1.16,1.95,2.24,3.05,3.23.93.84,1.97,1.65,3.21,1.88,2.3.44,4.48-1.22,5.93-3.06,1.6-2.03,2.75-4.42,3.34-6.94.5-2.13.52-4.61-.94-6.24-.48-.53-.98-.9-1.5-1.14"/>
      <path className="cls-1" d="M15.59,41.52c-1.46,1.56,1.15,3.12,2.49,3.17.69.02,1.38-.17,1.97-.52.83-.5.7-.37,1.41.17.85.65,2.26,1.08,3.3.68,1.23-.48,2.13-1.76,1.66-2.85,1.59,1.01,3.28.02,3.33-1.21.09-2.12-4.26-2.26-5.81-2.26-2.88,0-6.42.77-8.35,2.84Z"/>
      <path className="cls-1" d="M17.64,48.41c.14.86.44,1.7.87,2.46"/>
      <path className="cls-1" d="M21.52,52.46c.17,1.16.33,1.38.95,1.93"/>
      <path className="cls-1" d="M24.45,48.4c.23.82.35,1.56.26,2.14"/>
      <path className="cls-1" d="M29.09,46.32c.16.56.13,1.18-.07,1.72"/>
      <path className="cls-1" d="M27.58,52.94c-.16.6-.44,1.17-.84,1.64"/>
      <g>
        <path className="cls-1" d="M47.4,11.49c1.54.11,3.46.85,4.6,1.56,2.1,1.31,5.2,5.32,2.79,7.7-1.56,1.54-4.88,1.89-6.94,2.05-2.65.21-10.62.15-10.84-3.73-.31-5.29,5.49-7.95,10.39-7.59Z"/>
        <path className="cls-1" d="M38.24,23.44c-.19.61-.49,1.76-.03,2.23.6.63,1.45.86,2.26,1.07,1.96.51,3.99.79,6.03.76,1.24-.02,2.47-.2,3.69-.4,1.08-.18,2.32-.24,3.26-.86.66-.43.99-1.08,1.15-1.83.12-.56.4-1.8-.2-2.19-.43-.28-1.22.71-1.61.88-1.29.55-2.79.73-4.17.89-1.65.2-3.32.21-4.97-.05-1.39-.22-2.56-.8-3.82-1.39-.79-.37-1.3.04-1.55.8,0,.03-.02.06-.03.09Z"/>
        <path className="cls-1" d="M39.05,26.79c-2.85-.25-1.79,2-.34,2.35.65.16,1.34-.01,2,.1,1.17.19,2.03,1.2,3.14,1.63,1.58.6,3.33-.08,5.02-.05,1.39.02,2.73.53,4.12.56s2.98-.68,3.24-2.04c.07-.35.02-.75-.23-1.01-.31-.31-.8-.3-1.21-.45-.42-.15-.77-.48-.95-.89"/>
      </g>
      <g>
        <path className="cls-1" d="M116.05,48.1c.96,1.12,2.4,3.85.26,4.68-1.49.58-2.58-1.39-3.11-2.5-.89-1.87-1.17-3.89-2.36-5.63-1.25-1.84-3.54-4.03-5.71-4.65-2.23-.63-4.71-.65-6.93.11-2.46.84-4.33,2.63-5.64,4.84s-2.04,5.25-.64,7.71c.48.84,1.17,1.54,1.94,2.11.51.38,1.13.59,1.76.64,3.52.26,7.87.56,11.23.76,2.06.12,4.11.18,6.17.24,1.02.03,2.04.06,3.05.08,1.56.04,3.92.37,4.82-1.33.44-.85.34-2.24.2-3.15-.31-2.04-1.54-3.99-2.77-5.61"/>
        <path className="cls-1" d="M105.5,39.92c.1-1.82,1.44-3.5,3.19-4.01.6-.17,1.3-.2,1.79.19.71.57.3,1.26.65,2.1-.04-.79,1.13-.95,1.92-.9.78.04,1.52.54,1.85,1.25s.23,1.6-.24,2.22c.72-.58,1.89.13,2.04,1.04s-.42,1.79-1.09,2.42c-.9.86-2.04,1.48-3.26,1.75"/>
        <path className="cls-1" d="M98.61,39.99c-2.95-2.36-5.69-3.96-8.33-6.17-1.04.91-1.96,2.93-1.96,3.03,0,.21,3.74,2.61,6.61,4.55"/>
        <path className="cls-1" d="M90.76,51.3c-1.44-.44-2.78-.87-2.54-2.84.18-1.44,1.06-1.91,2.29-2.17.44-.09.65.19,1.1.17-1.43-.86-3.44-1.69-3.85-3.49-.51-2.26,1.41-3.57,3.48-3.46"/>
      </g>
      <g>
        <path className="cls-1" d="M68.13,30.69c-.01,1.32,0,2.64.19,3.94.06.5.4,2.98,1.3,1.82,1.45-1.88,2.14-7.74,2.73-9.96.43-1.65,1.51-3.72,1.14-5.44-.21-1.01-.96-1.91-1.95-2.23-2.31-.76-3.21,1.84-3.28,3.61-.08,2.07-.11,4.15-.12,6.23,0,.68-.01,1.36-.02,2.04Z"/>
        <path className="cls-1" d="M71.49,18.42c.53-1.42,1.62-2.61,2.99-3.25"/>
        <path className="cls-1" d="M70.81,18.46c1.28-1.59,1.08-4.16-.42-5.53"/>
      </g>
    </svg>
  );
}