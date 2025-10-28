"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Detect real hover capability (desktop mice / trackpads)
function useCanHover() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return canHover;
}

export default function Navbar() {
  const [ofertaOpen, setOfertaOpen] = useState(false);
  const ofertaRef = useRef<HTMLLIElement>(null);
  const canHover = useCanHover(); // true on real desktops, false on iPad

  // Close on outside click / Escape
  useEffect(() => {
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (!ofertaRef.current) return;
      if (!ofertaRef.current.contains(e.target as Node)) setOfertaOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOfertaOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    // show nav only on ≥1024px (desktop + iPad landscape).
    <nav className="hidden lg:block fixed top-0 z-50 right-0">
      <div className="px-8 h-16 flex items-center justify-between">
        <ul className="flex items-stretch gap-8 font-sans font-bold text-body h-full">
          <li className="h-full">
            <Link href="#about" className="inline-flex items-center h-full px-2 hover:text-blue-mid1">
              o mnie
            </Link>
          </li>

          {/* Oferta */}
          <li
            ref={ofertaRef}
            className="relative h-full"
            // Enable hover open/close ONLY when device truly supports hover
            onMouseEnter={canHover ? () => setOfertaOpen(true) : undefined}
            onMouseLeave={canHover ? () => setOfertaOpen(false) : undefined}
          >
            <button
              type="button"
              onClick={() => setOfertaOpen(v => !v)} // click-to-toggle always
              aria-expanded={ofertaOpen}
              aria-haspopup="menu"
              className="inline-flex items-center h-full px-2 hover:text-blue-mid1"
            >
              oferta
            </button>

            {ofertaOpen && (
              <ul
                role="menu"
                className="absolute left-0 top-full mt-0 flex flex-col
                           min-w-[12rem] py-3 border-1 border-light2 rounded-b-2xl overflow-hidden"
              >
                <li>
                  <Link href="#workshops" onClick={() => setOfertaOpen(false)} className="block px-4 py-2 hover:text-blue-mid1">
                    warsztaty
                  </Link>
                </li>
                <li>
                  <Link href="#events" onClick={() => setOfertaOpen(false)} className="block px-4 py-2 hover:text-blue-mid1">
                    eventy
                  </Link>
                </li>
                <li>
                  <Link href="#catering" onClick={() => setOfertaOpen(false)} className="block px-4 py-2 hover:text-blue-mid1">
                    catering
                  </Link>
                </li>
                <li>
                  <Link href="#szkolenia" onClick={() => setOfertaOpen(false)} className="block px-4 py-2 hover:text-blue-mid1">
                    szkolenia
                  </Link>
                </li>
                <li>
                  <Link href="#koncepty" onClick={() => setOfertaOpen(false)} className="block px-4 py-2 hover:text-blue-mid1">
                    koncepty
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li className="h-full">
            <Link href="#przepisy" className="inline-flex items-center h-full px-2 hover:text-blue-mid1">
              przepisy
            </Link>
          </li>
          <li className="h-full">
            <Link href="#lifestyle" className="inline-flex items-center h-full px-2 hover:text-blue-mid1">
              lifestyle
            </Link>
          </li>
          <li className="h-full">
            <Link href="#contact" className="inline-flex items-center h-full px-2 hover:text-blue-mid1">
              kontakt
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

