
import Header from "../domains/header/Header";
import About from "../domains/about/About";
import OverlayWave from "./OverlayWave";
import Offer from " @/domains/offer/Offer";
import { workshops } from "../domains/workshops/data/workshopData";
import { events } from "../domains/events/data/eventsData";
import HashScrollController from "../shared/ui/HashScrollController";
import WorkshopScroller from " @/domains/workshops/WorkshopScroller";
import Workshop from " @/domains/workshops/Workshop"
import EventsHeadlline from " @/domains/events/EventsHeadline"
import EventsScroller from " @/domains/events/EventsScroller"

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
        <Workshop/>
        <WorkshopScroller items={workshops} />
        <EventsHeadlline/>
        <EventsScroller items={events}/>
      
        {/* <Workshop/> */}
      </main>
    </div>
  );
}
