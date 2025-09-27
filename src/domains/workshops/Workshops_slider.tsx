"use client"

import Image from "next/image";

export default function Workshop() {
  return (
    <section id="workshops" className="bg-sand-200 w-full">
      <div className="mx-auto w-full px-4 py-10 text-center">
        <h2 className="font-display text-display-5xl text-blue-mid1">1. Warsztaty</h2>
        <p className="font-sans font-bold text-body mt-6 max-w-prose mx-auto text-cocoa-700">
          Współpracuję z markami, firmami i osobami prywatnymi, tworząc wyjątkowe doświadczenia kulinarne…
        </p>
      </div>

      {/* Wavy-edged image (your flatter shape) */}
      <div className="mt-10 mx-auto w-full max-w-[520px]">
        <div className="wavy-mask">
          <Image
            src="/images/invest_komfort_x_dom_kultury_chalupy_6.jpg"
            alt="Mateusz przy pracy"
            width={920}
            height={1021}
            className="w-full h-auto block"
            priority={false}
          />
        </div>
      </div>

      <style jsx global>{`
        /* Your provided shape (flatter top wave, straight bottom) */
        .wavy-mask {
          display: block;

          /* Safari / iOS */
          -webkit-mask-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYuMTIgMjU3LjE4IiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIj48cGF0aCBmaWxsPSJibGFjayIgZD0iTTI1Ni4xMiwyMi41M2MtMzEuODUsOC4wOC02NS40NCwxMi44My0xMTQuMjcsMS44NUM4My4xNCwxMS4xOCw2NS42LC0xLjYzLDAsLjE3djI1Ny4wMWgyNTYuMTJWMjIuNTNaIi8+PC9zdmc+");
          -webkit-mask-size: 100% 100%;
          -webkit-mask-repeat: no-repeat;

          /* Other browsers */
          mask-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYuMTIgMjU3LjE4IiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIj48cGF0aCBmaWxsPSJibGFjayIgZD0iTTI1Ni4xMiwyMi41M2MtMzEuODUsOC4wOC02NS40NCwxMi44My0xMTQuMjcsMS44NUM4My4xNCwxMS4xOCw2NS42LC0xLjYzLDAsLjE3djI1Ny4wMWgyNTYuMTJWMjIuNTNaIi8+PC9zdmc+");
          mask-size: 100% 100%;
          mask-repeat: no-repeat;
        }
      `}</style>
    </section>
  );
}
