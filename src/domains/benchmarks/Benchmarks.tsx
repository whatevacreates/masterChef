"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import EqualWidthLines from "./EqualWidthLines";

gsap.registerPlugin(ScrollToPlugin);

type BenchmarkItem = { s1: string; s2: string; s3: string};

interface BenchmarksProps {
  items?: BenchmarkItem[];
  className?: string;
  stepDuration?: number;    // seconds to move between slides
  hold?: number;            // seconds to pause on each slide
  ease?: string;            // GSAP ease (e.g., "power3.out")
  pauseOnHover?: boolean;   // default true
}

const DEFAULT_ITEMS: BenchmarkItem[] = [
  { s1: "Prawie 100K", s2: "obserwujących", s3: "na Instagramie" },
  { s1: "100+ eventów", s2: "catering", s3: "warsztaty szkolenia" },
  { s1: "50+ warsztatów", s2: "koncepcja", s3: "i realizacja" },
  { s1: "100+ brandów", s2: "współprace", s3: "i kampanie" },
  { s1: "200+ cateringów", s2: "od małych", s3: "do dużych eventów" },
];

export default function Benchmarks({
  items = DEFAULT_ITEMS,
  className = "",
  stepDuration = 1,
  hold = 1.2,
  ease = "power3.out",
  pauseOnHover = true,
}: BenchmarksProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Duplicate once to enable seamless wrap
  const loopItems = useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    // kill previous run
    tlRef.current?.kill();
    tlRef.current = null;

    const cards = Array.from(
      el.querySelectorAll<HTMLLIElement>("[data-bench-card]")
    );

    // Only measure the first run (not the duplicated part)
    const firstRun = cards.slice(0, items.length);

    const build = () => {
      if (!firstRun.length) return;

      const stops = firstRun.map((li) => li.offsetLeft);
      const half = el.scrollWidth / 2; // end of first copy

      // Start at the first slide
      gsap.set(el, { scrollTo: { x: stops[0] ?? 0 } });

      const tl = gsap.timeline({ repeat: -1, defaults: { ease } });

      // optional hold on the first slide
      if (hold > 0) tl.to({}, { duration: hold });

      // step through each slide in the first run
      for (let i = 1; i < stops.length; i++) {
        tl.to(el, { duration: stepDuration, scrollTo: { x: stops[i] + 1 } }); // +1 avoids right-edge clipping
        if (hold > 0) tl.to({}, { duration: hold });
      }

      // tween to the first duplicate of slide 0
      tl.to(el, { duration: stepDuration, scrollTo: { x: half + 1 } });
      if (hold > 0) tl.to({}, { duration: hold });

      // jump back to the start (seamless due to duplication)
      tl.add(() => { gsap.set(el, { scrollTo: { x: 0 } }); });

      tlRef.current = tl;
    };

    // build after layout is stable
    const id = requestAnimationFrame(build);

    // hover/focus pause
    const pause = () => tlRef.current?.pause();
    const play = () => tlRef.current?.resume();
    if (pauseOnHover) {
      el.addEventListener("mouseenter", pause);
      el.addEventListener("mouseleave", play);
      el.addEventListener("focusin", pause);
      el.addEventListener("focusout", play);
    }

    // rebuild on resize
    const ro = new ResizeObserver(() => {
      tlRef.current?.kill();
      tlRef.current = null;
      requestAnimationFrame(build);
    });
    ro.observe(el);

    return () => {
      cancelAnimationFrame(id);
      tlRef.current?.kill();
      if (pauseOnHover) {
        el.removeEventListener("mouseenter", pause);
        el.removeEventListener("mouseleave", play);
        el.removeEventListener("focusin", pause);
        el.removeEventListener("focusout", play);
      }
      ro.disconnect();
    };
  }, [items, loopItems.length, stepDuration, hold, ease, pauseOnHover]);

  return (
    <section aria-label="Benchmarks" className={`relative w-full ${className}`}>
      {/* Hide scrollbar */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div
        ref={scrollerRef}
        className="no-scrollbar overflow-x-auto max-w-[100vw] scroll-px-2" // tiny padding fixes right-edge clipping
      >
        <ul className="flex min-h-[30vh] bg-blue-dark ">
          {loopItems.map((it, idx) => {
            return (
              <li
                key={idx}
                data-bench-card
                className="min-w-full flex "
              >
                <article className="w-full bg-blue-dark">
                  <EqualWidthLines
                    lines={[it.s1, it.s2, it.s3]}
                    className="h-[100px]  flex flex-col items-center justify-center text-center w-full h-full"
                    lineClassName="font-display text-light2 leading-[0.9] block"
                    min={18}
                    max={200}
                  />
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
