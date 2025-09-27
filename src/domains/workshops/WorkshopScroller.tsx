import type { Workshop } from "./data/workshopData";
import WorkshopImage from "./WorkshopImage";
import WorkshopText from "./WorkshopText";

export default function WorkshopScroller({ items }: { items: Workshop[] }) {
  return (

    <section id="workshops" className="bg-sand-200 w-full">
      <div className="mx-auto w-full px-4 py-10 text-center">
        <h2 className="font-display text-display-5xl text-blue-mid1">1. Warsztaty</h2>
        <p className="font-sans font-bold text-body mt-6 max-w-prose mx-auto text-cocoa-700">
          Współpracuję z markami, firmami i osobami prywatnymi, tworząc wyjątkowe doświadczenia kulinarne…
        </p>
      </div>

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
      <div className="pointer-events-none absolute left-0 top-0 h-full " />
      <div className="pointer-events-none absolute right-0 top-0 h-full" />

      {items.map((w, i) => (
        <div key={i} className="contents">
          <WorkshopImage {...w.image} priority={i === 0} />
          <WorkshopText {...w.text} />
        </div>
      ))}
    </div>
    </section>
  );
}

