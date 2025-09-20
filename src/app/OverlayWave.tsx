// app/_components/FloatingWaves.tsx
"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WavesAnimated from "../shared/components/WavesAnimated"; // adjust path
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function OverlayWave({ interactive = true }: { interactive?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    // Parallax-ish follow: move a bit as you scroll
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 0, x: 0, rotate: 0 },
        {
          y: 0,                 // how much it “follows”
          x: 0,
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, boxRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={boxRef}
      className={[
        "fixed right-4 top-4 md:right-8 md:top-8 z-50",
        interactive ? "pointer-events-auto" : "pointer-events-none",
        "w-28 md:w-40 select-none"
      ].join(" ")}
    >

      {/* If this opens the menu, wrap in Link */}
     <Link href="/menu#top" aria-label="Open menu" scroll-top> 
        <div className="overflow-hidden">
          <WavesAnimated className="block w-full h-auto mt-2 text-light2" />
          <WavesAnimated className="block w-full h-auto mt-2 text-light2" />
        <WavesAnimated className="block w-full h-auto mt-2 text-light2" /> 
        </div>
      </Link> 
    </div>
  );
}
