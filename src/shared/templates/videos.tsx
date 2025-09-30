"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type SmartVideoProps = {
  webm: string;                 // preferred
  mp4: string;                  // fallback for Safari/iOS/older
  width: number;
  height: number;
  className?: string;
  observeSelector?: string;     // optional: observe parent instead of <video>
  rootMargin?: string;          // when to start/stop play
};

function canPlayWebM(): boolean {
  if (typeof document === "undefined") return false;
  const v = document.createElement("video");
  // VP9 WebM
  return !!v.canPlayType('video/webm; codecs="vp9"') || !!v.canPlayType("video/webm");
}

export default function SmartVideo({
  webm,
  mp4,
  width,
  height,
  className,
  observeSelector,
  rootMargin = "600px 0px",
}: SmartVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);

  // decide once per mount which URL to use; render only one <source>
  const src = useMemo(() => (canPlayWebM() ? webm : mp4), [webm, mp4]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target =
      (observeSelector && document.querySelector(observeSelector)) || el;

    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin, threshold: 0.01 }
    );
    if (target) io.observe(target);
    return () => io.disconnect();
  }, [observeSelector, rootMargin]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tryPlay = () => {
      el.muted = true;
      el.playsInline = true;
      el.loop = true;          // simple forward loop
      if (inView) el.play().catch(() => {});
      else el.pause();
    };
    const onLoadedData = () => tryPlay();
    const onVisibility = () => (document.hidden ? el.pause() : tryPlay());

    tryPlay(); // initial attempt
    el.addEventListener("loadeddata", onLoadedData);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      el.removeEventListener("loadeddata", onLoadedData);
      document.removeEventListener("visibilitychange", onVisibility);
      el.pause();
    };
  }, [inView, src]);

  return (
    <video
      ref={ref}
      className={className}
      width={width}
      height={height}
      muted
      playsInline
      preload="auto"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <source src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
    </video>
  );
}