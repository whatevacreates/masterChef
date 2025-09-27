import type { Workshop } from "./data/workshopData";
import WorkshopImage from "./WorkshopImage";
import WorkshopText from "./WorkshopText";

export default function WorkshopScroller({ items }: { items: Workshop[] }) {
  return (
    <div
      className="
        relative -mx-4 px-4 pb-10
        flex gap-6 overflow-x-auto overflow-y-hidden
        [scroll-snap-type:x_mandatory]
      "
      style={{ WebkitOverflowScrolling: "touch" }}
      aria-label="Warsztaty — przewijaj w prawo"
    >
      {/* gradient hints at edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-sand-200 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-sand-200 to-transparent" />

      {items.map((w, i) => (
        <div key={i} className="contents">
          <WorkshopImage {...w.image} priority={i === 0} />
          <WorkshopText {...w.text} />
        </div>
      ))}
    </div>
  );
}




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