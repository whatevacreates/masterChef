"use client";

import { useEffect, useRef } from "react";

type ThreeLines = [string, string, string];

interface EqualWidthLinesProps {
  lines: ThreeLines;                 // exactly 3 lines
  className?: string;                // wrapper classes (width/align)
  lineClassName?: string;            // per-line classes (font, color)
  min?: number;                      // min font size (px)
  max?: number;                      // max font size (px)
  precision?: number;                // binary search stop threshold (px)
}

/**
 * Auto-fits each line to fill the container width (independently),
 * so all three lines appear the same visual width.
 */
export default function EqualWidthLines({
  lines,
  className,
  lineClassName,
  min = 14,
  max = 160,
  precision = 0.5,
}: EqualWidthLinesProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-fit]"));

    const fit = (el: HTMLElement) => {
      const parent = el.parentElement as HTMLElement | null;
      if (!parent) return;

      const target = parent.clientWidth;
      el.style.whiteSpace = "nowrap";
      el.style.display = "block";

      // Binary search for the largest size that fits
      let lo = min, hi = max;
      while (hi - lo > precision) {
        const mid = (lo + hi) / 2;
        el.style.fontSize = `${mid}px`;
        if (el.scrollWidth > target) hi = mid;
        else lo = mid;
      }
      lo = Math.round(lo/1.5);
      el.style.fontSize = `${lo}px`;
    };

    const run = () => els.forEach(fit);

    const id = requestAnimationFrame(run);
    const ro = new ResizeObserver(() => requestAnimationFrame(run));
    ro.observe(root);

    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
    };
  }, [lines, min, max, precision]);

  return (
    <div ref={rootRef} className={className}>
      {lines.map((t, i) => (
        <span key={i} data-fit className={lineClassName}>
          {t}
        </span>
      ))}
    </div>
  );
}
