"use client";

import { useEffect } from "react";

export default function HashScrollController({ resetOnReload = true }:{ resetOnReload?: boolean }) {
  useEffect(() => {
    const nav = performance.getEntriesByType?.("navigation")?.[0] as PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === "reload";

    if (resetOnReload && isReload && location.hash) {
      // remove hash so browser won’t auto-jump on reload
      history.replaceState(null, document.title, location.pathname + location.search);
      // ensure we’re at the top
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    } else if (location.hash) {
      // ensure hash scroll happens after layout paints (good with sticky headers)
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    }
  }, []);

  return null;
}
