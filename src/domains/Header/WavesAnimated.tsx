"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {waveConfig} from "../../shared/configs/waveConfig";

type Props = {
  speed?: number;          // 1 == ~100px/s in horizontalLoop
  thickness?: number;      // SVG stroke width (px)
  className?: string;      // Tailwind for color/z-index/etc.
  height?: number;         // container height (px). Default = 68
};

export default function WaveOcean({
  speed = 0.1,
  thickness = 32,
  className = "",
  height = 20,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState(4);

  // Intrinsic SVG 
  const W = 974;
  const H = 100;
//   const PATH =
//     "M10,11.24C87.82.78,141.52,62.83,216,58.24c52.32-3.23,95.31-42.01,151-47,72.9-6.54,92.84,13.94,154,36,92.21,33.26,134.75-21.19,211.34-34.33,8.44-1.45,17.29-2.39,26.66-2.67,0,0,6.23-.49,17.42.9,60.16,7.48,108.19,50.98,170.98,47.1,52.32-3.23,95.31-42.01,151-47,72.9-6.54,92.84,13.94,154,36,102.37,36.93,143.52-34.25,238-37";

//  const PATH ="M628.48,474.33c-74.97,5.77-91.1-15.77-153-38-98.78-35.48-135.19,31.84-221,38-67.42,4.84-90.77-12.13-148-35-25.38-10.14-78.04-11.79-92-24-27.41-23.97-13.8-74.06,23-79,77.82-10.45,131.52,51.6,206,47,52.32-3.23,95.31-42.01,151-47,72.9-6.54,92.84,13.94,154,36,102.37,36.93,143.52-34.25,238-37,42.15-1.23,159.65,17.14,120.5,84.5-22.98,39.55-64.58,10.03-95.5,6.5-71.21-8.13-115.19,42.78-183,48Z";

  const PATH="M13.5,13.5c60.89,0,60.89,50,121.77,50s60.89-50,121.78-50,60.89,50,121.78,50,60.89-50,121.78-50,60.89,50,121.78,50,60.89-50,121.78-50,60.89,50,121.78,50,60.89-50,121.78-50"

//   // ---- make enough tiles for any width
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      const containerWidth = entry.contentRect.width || 0;
      // each tile’s pixel width given desired height (preserve aspect)
      const tileW = (W / H) * height;
      const needed = Math.ceil(containerWidth / tileW) + 2; // one on each side
      setTiles(Math.max(needed, 4));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  // ---- horizontalLoop from your snippet (slightly TS/React-ified)
  function horizontalLoop(items: Element[] | NodeListOf<Element>, config: any = {}) {
    const arr = gsap.utils.toArray(items) as HTMLElement[];
    const tl = gsap.timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: "none" },
      onReverseComplete: () => { tl.totalTime(tl.rawTime() + tl.duration() * 50); },
    });

    const length = arr.length;
    const startX = arr[0].offsetLeft;
    const times: number[] = [];
    const widths: number[] = [];
    const xPercents: number[] = [];
    let curIndex = 0;

    const pps = (config.speed || 1) * 100; // pixels per second
    const snap =
      config.snap === false
        ? (v: number) => v
        : gsap.utils.snap(config.snap || 1);

    gsap.set(arr, {
      xPercent: (i, el) => {
        const w = (widths[i] = parseFloat(gsap.getProperty(el, "width", "px") as string));
        xPercents[i] = snap(
          ((parseFloat(gsap.getProperty(el, "x", "px") as string) / w) * 100) +
          (gsap.getProperty(el, "xPercent") as number)
        );
        return xPercents[i];
      },
    });
    gsap.set(arr, { x: 0 });

    const last = arr[length - 1];
    const totalWidth =
      last.offsetLeft +
      (xPercents[length - 1] / 100) * widths[length - 1] -
      startX +
      last.offsetWidth * (gsap.getProperty(last, "scaleX") as number) +
      (parseFloat(config.paddingRight) || 0);

    for (let i = 0; i < length; i++) {
      const item = arr[i];
      const curX = (xPercents[i] / 100) * widths[i];
      const distanceToStart = item.offsetLeft + curX - startX;
      const distanceToLoop = distanceToStart + widths[i] * (gsap.getProperty(item, "scaleX") as number);

      tl.to(
        item,
        {
          xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
          duration: distanceToLoop / pps,
        },
        0
      )
        .fromTo(
          item,
          {
            xPercent: snap(((curX - distanceToLoop + totalWidth) / widths[i]) * 100),
          },
          {
            xPercent: xPercents[i],
            duration: (curX - distanceToLoop + totalWidth - curX) / pps,
            immediateRender: false,
          },
          distanceToLoop / pps
        )
        .add("label" + i, distanceToStart / pps);
      times[i] = distanceToStart / pps;
    }

    function toIndex(index: number, vars: gsap.TweenVars = {}) {
      Math.abs(index - curIndex) > length / 2 &&
        (index += index > curIndex ? -length : length);
      const newIndex = gsap.utils.wrap(0, length, index) as number;
      let time = times[newIndex];
      if ((time > tl.time()) !== (index > curIndex)) {
        vars.modifiers = { time: gsap.utils.wrap(0, tl.duration()) };
        time += tl.duration() * (index > curIndex ? 1 : -1);
      }
      curIndex = newIndex;
      vars.overwrite = true;
      return tl.tweenTo(time, vars);
    }

    (tl as any).next = (vars?: gsap.TweenVars) => toIndex(curIndex + 1, vars);
    (tl as any).previous = (vars?: gsap.TweenVars) => toIndex(curIndex - 1, vars);
    (tl as any).current = () => curIndex;
    (tl as any).toIndex = (index: number, vars?: gsap.TweenVars) => toIndex(index, vars);
    (tl as any).times = times;

    tl.progress(1, true).progress(0, true);
    if (config.reversed) {
      (tl.vars as any).onReverseComplete?.();
      tl.reverse();
    }
    return tl;
  }

  // ---- build the loop once DOM is ready
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return () => {};
    const items = el.querySelectorAll(".wave-tile"); // HTML tiles (divs)
    const tl = horizontalLoop(items, waveConfig);
    return () => tl.kill();
  }, [tiles, speed, height, thickness]);

  // pixel width of a single tile at the chosen height
  const tileWidth = (W / H) * height;

  return (
    <div ref={wrapRef} className={className} style={{ width: "100%", height }}>
      {/* row of tiles (HTML) so horizontalLoop can measure widths/offsets */}
      <div style={{ display: "flex", gap: -1 }}>
        {Array.from({ length: tiles }, (_, i) => (
          <div
            key={i}
            className="wave-tile"
            style={{ width: tileWidth, height, flex: "0 0 auto" }}
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              stroke="currentColor"          /* use Tailwind color on parent */
              strokeWidth={thickness}
              strokeLinecap="square"
              strokeLinejoin="round"
              style={{ display: "block", vectorEffect: "non-scaling-stroke" as any }}
            >
              <path d={PATH} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
