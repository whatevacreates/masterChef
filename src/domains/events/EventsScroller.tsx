import type { Events } from "./data/eventsData";
import EventImage from "./EventsImage";
import EventText from "./EventsText";

export default function EventsScroller({ items }: { items: Events[] }) {
  return (

    <section id="events" className="bg-ink-800 w-full">
    <div
      className="
        relative -mx-4 px-4 pb-10
        flex gap-6 overflow-x-auto overflow-y-hidden
        [scroll-snap-type:x_mandatory]
      "
      style={{ WebkitOverflowScrolling: "touch" }}
      aria-label="Events — przewijaj w prawo"
    >
      {/* gradient hints at edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full " />
      <div className="pointer-events-none absolute right-0 top-0 h-full " />

      {items.map((w, i) => (
        <div key={i} className="contents">
          <EventImage {...w.image} priority={i === 0} />
          <EventText {...w.text}/>
        </div>
      ))}
    </div>
    </section>
  );
}

