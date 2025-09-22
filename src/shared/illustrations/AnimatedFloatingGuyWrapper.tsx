"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import GuyAndVeggiesSVG from "../illustrations/FloatingGuyWithVeggies";

export default function AnimatedGuyAndVeggies({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useLayoutEffect(() => {
    if (!svgRef.current) return;

    const paths = Array.from(svgRef.current.querySelectorAll<SVGPathElement>("path"));

    // prepare stroke-dash
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
    });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.2, stagger: 0.015 });
    tl.to(paths, { opacity: 0.85, duration: 5, yoyo: true, repeat: -1 }, "-=1");

    return () => {
      tl.kill();
      // optional: remove inline prep styles
      paths.forEach((p) => {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
      });
    };
  }, []);

  return <GuyAndVeggiesSVG ref={svgRef} className={className} />;
}
