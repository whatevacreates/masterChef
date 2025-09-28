import type { Workshop } from "./data/workshopData";
import WorkshopImage from "./WorkshopImage";
import WorkshopText from "./WorkshopText";

export default function WorkshopScroller({ items }: { items: Workshop[] }) {
  return (

    // <section id="workshops" className="bg-ink-800 w-full">
    <section id="workshops" className="bg-blue-mid1 w-full">
    <div
      className="
        relative 
        flex overflow-x-auto overflow-y-hidden
        [scroll-snap-type:x_mandatory]
      "
      style={{ WebkitOverflowScrolling: "touch" }}
      aria-label="Warsztaty — przewijaj w prawo"
    >
      {/* gradient hints at edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full " />
      <div className="pointer-events-none absolute right-0 top-0 h-full " />

      {items.map((w, i) => (
        <div key={i} className="contents">
          <WorkshopImage {...w.image} priority={i === 0} />
          <WorkshopText {...w.text}/>
        </div>
      ))}
    </div>
    </section>
  );
}

