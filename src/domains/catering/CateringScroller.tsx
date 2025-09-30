import type { Catering } from "./data/cateringData";
import CateringImage from "./CateringImage";
import CateringText from "./CateringText";
import SwipeRightHint from "../../shared/ui/SwipeRightHint";

export default function CateringScroller({ items }: { items: Catering[] }) {
  return (

  
    <section id="catering" className="bg-blue-mid1 w-full">
    <div
      className="
        relative 
        flex overflow-x-auto overflow-y-hidden
        [scroll-snap-type:x_mandatory]
        min-h-[280px] md:min-h-[360px] 
      "
     
      style={{ WebkitOverflowScrolling: "touch" }}
      aria-label="Warsztaty — przewijaj w prawo"
    >
    <SwipeRightHint />
      <div className="pointer-events-none absolute left-0 top-0 h-full " />
      <div className="pointer-events-none absolute right-0 top-0 h-full " />
      {items.map((w, i) => (
        <div key={i} className="contents">
           <SwipeRightHint />
          <CateringImage {...w.image} priority={i === 0} />
          <CateringText {...w.text}/>
        </div>
      ))}
    </div>
    </section>
  );
}

