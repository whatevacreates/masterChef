"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import EqualWidthLines from "./EqualWidthLines";

gsap.registerPlugin(ScrollToPlugin);

type BenchmarkItem = { heading: string; sub: string };

interface BenchmarksProps {
  items?: BenchmarkItem[];
  className?: string;
  stepDuration?: number;   // seconds to move between tiles
  hold?: number;           // seconds to pause on each tile
  ease?: string;           // GSAP ease name
  pauseOnHover?: boolean;  // default true
}

const DEFAULT_ITEMS: BenchmarkItem[] = [
  { heading: "Prawie 100K", sub: "obserwujących\nna Instagramie" },
  { heading: "100+ eventów", sub: "obserwujących\nna Instagramie" },
  { heading: "50+ warsztatów", sub: "obserwujących\nna Instagramie" },
  { heading: "30+ brandów", sub: "obserwujących\nna Instagramie" },
  { heading: "200+ cateringów", sub: "obserwujących\nna Instagramie" },
];

export default function Benchmarks({
  items = DEFAULT_ITEMS,
  className = "",
  stepDuration = 1,
  hold = 2,
  ease = "power3.out",
  pauseOnHover = true,
}: BenchmarksProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);



  // Duplicate once for seamless wrap
  const loopItems = useMemo(() => [...items, ...items], [items]);

  // Build / rebuild animation
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    // kill previous
    tlRef.current?.kill();
    tlRef.current = null;

    // positions of first run only
    const cards = Array.from(
      el.querySelectorAll<HTMLLIElement>("[data-bench-card]")
    );
    const n = items.length;
    const firstRun = cards.slice(0, n);

    // In case fonts/layout shift, force a read after next frame
    const build = () => {
      const positions = firstRun.map((card) => card.offsetLeft);
      const half = el.scrollWidth / 2;

      // Start at the very first tile
      gsap.set(el, { scrollTo: { x: positions[0] ?? 0 } });

      const tl = gsap.timeline({
        repeat: -1,
        defaults: { ease },
      });

      // Optional: initial small hold on the first tile
      if (hold > 0) tl.to({}, { duration: hold });

      // Step through every tile in the first run
      for (let i = 1; i < positions.length; i++) {
        tl.to(el, { duration: stepDuration, scrollTo: { x: positions[i] } });
        if (hold > 0) tl.to({}, { duration: hold });
      }

      // Move one more step to the first duplicate (half-way)
      tl.to(el, { duration: stepDuration, scrollTo: { x: half } });
      if (hold > 0) tl.to({}, { duration: hold });

      // Jump back to start instantly (looks seamless thanks to duplication)
      tl.add(() => { gsap.set(el, { scrollTo: { x: 0 } }); });

      tlRef.current = tl;
    };

    // Build on next frame to ensure sizes are final
    const id = requestAnimationFrame(build);

    // Pause on hover/focus if enabled
    const pause = () => tlRef.current?.pause();
    const play = () => tlRef.current?.resume();

    if (pauseOnHover) {
      el.addEventListener("mouseenter", pause);
      el.addEventListener("mouseleave", play);
      el.addEventListener("focusin", pause);
      el.addEventListener("focusout", play);
    }

    // Rebuild on resize (cards can change width)
    const onResize = () => {
      tlRef.current?.kill();
      tlRef.current = null;
      // small debounce via rAF
      requestAnimationFrame(build);
    };
    const ro = new ResizeObserver(onResize);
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
      {/* hide native scrollbar */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div ref={scrollerRef} className="no-scrollbar overflow-x-auto max-w-[100vw]">
        <ul className="flex">
          {loopItems.map((it, idx) => (
            // <li
            //   key={idx}
            //   data-bench-card
            //   className="shrink-0 flex items-center justify-center"
            // >
            //   {/* Full viewport width per tile on mobile */}
            //   <article className="w-screen bg-blue-dark p-10 sm:p-6">
            //     <div className="text-light2 text-center flex flex-col items-center justify-center">
            //       <div className="text-5xl leading-none tracking-tight font-display">
            //         {it.heading}
            //       </div>
            //       <p className="whitespace-pre-line text-h3 leading-tight opacity-95 font-display">
            //         {it.sub}
            //       </p>
            //     </div>
            //   </article>
            // </li>
            <EqualWidthLines 
    lines={["Prawie 100KPP", "PPobserwujących", "PPna Instagramie"]}
    className="bg-red border-1 m-5 border-black mx-auto max-w-[min(92vw,640px)] text-center"
    lineClassName="font-display text-light2 leading-[5] block"
    min={18}
    max={200}
  />
          ))}
        </ul>
      </div>
    </section>
  );
}
