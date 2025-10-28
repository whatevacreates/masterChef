
import type { Workshop } from "../workshops/data/workshopData";
import WorkshopImage from "../workshops/WorkshopImage";
import OfferTextTemplate from "./OfferTextTemplate";
import SwipeRightHint from "../../shared/ui/SwipeRightHint";

// export default function WorkshopScroller({ items }: { items: Workshop[] }) {


const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

type Props = {
  items: Workshop[];
  bgColour?: string;
  headlineColour: "text-blue-mid1";
}

export default function ({items, bgColour, headlineColour} :Props)
{
  
  return (

    // <section id="workshops" className="bg-ink-800 w-full">
    <section id="workshops" className={cx("w-full", bgColour)}>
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
    {/* <SwipeRightHint /> */}
      <div className="pointer-events-none absolute left-0 top-0 h-full " />
      <div className="pointer-events-none absolute right-0 top-0 h-full " />
      {items.map((w, i) => (
        <div key={i} className="contents">
                     {/* <SwipeRightHint position={'absolute bottom-[3.9rem] right-[0rem] translate-x-[5rem]'} knocks={27} width={300} height={56} strokeWidth={7}/>
           <SwipeRightHint position={'absolute bottom-[2.3rem] right-[4rem] translate-x-[5rem]'} knocks={17} width={300} height={56} strokeWidth={7}/>
           <SwipeRightHint position={'absolute bottom-[0.8rem] right-[1rem] translate-x-[5rem]'} knocks={23} width={300} height={56} strokeWidth={7}/> */}
            <SwipeRightHint position={'absolute bottom-[0.8rem] right-[0.2rem] translate-x-[5rem]'} knocks={3} width={350} height={76} />
          <WorkshopImage {...w.image} priority={i === 0} />
          <OfferTextTemplate {...w.text} headlineColour={headlineColour}/>
        </div>
      ))}
    </div>
    </section>
  );
}

