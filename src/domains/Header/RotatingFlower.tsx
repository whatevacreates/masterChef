"use client";
import { useLayoutEffect, useEffect, useRef } from "react";
import gsap from "gsap";
import Flower from "./Flower";

export default function AnimatedFlower() {
  const flowerRef = useRef<HTMLDivElement>(null);


useEffect(() => {
  const ctx = gsap.context(() => {
    const el = flowerRef.current;
    if (!el) return;

    const R = gsap.utils.random; // R(min,max)

    const step = () => {
      gsap.to(el, {
        x: R(-120, 120),          // horizontal play range
        y: R(-80, 80),            // vertical play range
        rotation: "+=" + R(120, 240),
        duration: R(1.6, 3.2),    // varied speed
        ease: "power2.inOut",
        onComplete: step,         // chain next random move
      });
    };

    step(); // start wandering
  }, flowerRef);

  return () => ctx.revert();
}, []);

    
  return (
    <div
      ref={flowerRef}
      className="
        absolute z-20
        left-[20%] bottom-[10rem]
        w-12 h-12
        pointer-events-none
        md:w-24 md:h-24
      "
    >
      <Flower />
    </div>
  );
}
