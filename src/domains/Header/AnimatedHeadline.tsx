"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  text?: string;
  className?: string;
  baseAmplitude?: number;   // px height of the wave
  hoverAmplitude?: number;  // px on hover
  speed?: number;           // wave speed factor
  wavelength?: number;      // phase gap between letters (higher = tighter wave)
  direction?: 1 | -1;       // 1 = left -> right, -1 = right -> left
};

export default function AnimatedTitle({
  text = "SKATe LOVE FOOD",
  className = "font-display text-display-5xl md:text-[10rem] text-light2",
  baseAmplitude = 14,
  hoverAmplitude = 18,
  speed = 1.0,
  wavelength = 0.55,
  direction = 1,
}: Props) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const ampRef = useRef(baseAmplitude);
  const speedRef = useRef(speed);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    // Respect reduced motion
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const letters = Array.from(el.querySelectorAll<HTMLSpanElement>(".lt"));
      if (!letters.length) return;

      // 1) Intro: pop in with a gentle lift
      gsap.set(letters, {
        yPercent: 60,
        scale: 0.9,
        rotation: () => gsap.utils.random(-6, 6, 1),
        opacity: 0,
        transformOrigin: "50% 80%",
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(letters, {
        yPercent: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.9,
        stagger: { each: 0.035, from: "center" },
      });

      // 2) Surf wave: continuous sine travelling across letters
      // Fast perf setters:
      const setY = letters.map((ch) => gsap.quickSetter(ch, "y", "px"));
      const setR = letters.map((ch) => gsap.quickSetter(ch, "rotation", "deg"));
      const setS = letters.map((ch) => gsap.quickSetter(ch, "skewX", "deg"));

      // Tunables for “side-view swell” look
      const rotScale = 0.25; // how much crest tilts
      const skewScale = 0.35; // how much face of wave leans
      const bias = 0.15;      // small asymmetry to make the crest snappier

      const tick = () => {
        const t = gsap.ticker.time * (1.2 * speedRef.current); // base angular speed
        const A = ampRef.current;                               // amplitude in px

        // travel: phase = i * wavelength; time marches forward; direction flips sign
        for (let i = 0; i < letters.length; i++) {
          const phase = i * wavelength * direction;
          const s = Math.sin(t - phase);
          const c = Math.cos(t - phase); // derivative proxy (slope)

          // Y displacement (crest a touch sharper using bias)
          const y = (s + bias * Math.sign(s) * s * s) * A;

          // rotation/skew hint the “face” of the wave via slope (c)
          setY[i](y);
          setR[i](c * A * rotScale);
          setS[i](c * A * skewScale);
        }
      };

      gsap.ticker.add(tick);

      // 3) Hover: boost amplitude & speed slightly (like catching a set wave)
      const onEnter = () => {
        gsap.to(ampRef, { current: hoverAmplitude, duration: 0.25, ease: "power2.out" });
        gsap.to(speedRef, { current: speed * 1.35, duration: 0.25, ease: "power2.out" });
        gsap.to(el, { filter: "hue-rotate(6deg)", duration: 0.25 });
      };
      const onLeave = () => {
        gsap.to(ampRef, { current: baseAmplitude, duration: 0.3, ease: "power2.out" });
        gsap.to(speedRef, { current: speed, duration: 0.3, ease: "power2.out" });
        gsap.to(el, { filter: "hue-rotate(0deg)", duration: 0.3 });
      };
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        gsap.ticker.remove(tick);
        tl.kill();
        gsap.killTweensOf(letters);
      };
    }, rootRef);

    return () => ctx.revert();
  }, [baseAmplitude, hoverAmplitude, speed, wavelength, direction]);

  // Split the text to individual spans (spaces preserved)
  const nodes = text.split("").map((c, i) =>
    c === " " ? (
      <span key={`sp-${i}`} className="lt inline-block whitespace-pre">
        {" "}
      </span>
    ) : (
      <span key={i} className="lt inline-block will-change-transform">
        {c}
      </span>
    )
  );

  return (
    <h1 ref={rootRef} aria-label={text} className={`${className} select-none leading-[0.9]`}>
      {nodes}
    </h1>
  );
}
