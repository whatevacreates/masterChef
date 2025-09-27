
import Header from "../domains/header/Header";
import About from "../domains/about/About";
import OverlayWave from "./OverlayWave";
import Offer from " @/domains/offer/Offer"
import Workshop from " @/domains/workshops/Workshops";
import { workshops } from "../domains/workshops/data/workshopData";
import HashScrollController from "../shared/ui/HashScrollController";
import WorkshopScroller from " @/domains/workshops/WorkshopScroller";

export default function Page() {
  return (
    <div>
      {/* <NavigationBar /> */}
      <main>
        <HashScrollController resetOnReload />
        <OverlayWave/>
        <Header />
        <About />
        <Offer/>
        <WorkshopScroller items={workshops} />
         <WorkshopScroller items={workshops} />
          <WorkshopScroller items={workshops} />
        {/* <Workshop/> */}
      </main>
    </div>
  );
}
