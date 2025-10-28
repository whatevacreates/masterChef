
import Header from "../domains/header/Header";
import About from "../domains/about/About";
import OverlayWave from "./OverlayWave";
import Offer from " @/domains/offer/Offer";
import { workshops } from "../domains/workshops/data/workshopData";
import { events } from "../domains/events/data/eventsData";
import HashScrollController from "../shared/ui/HashScrollController";
import WorkshopScroller from " @/domains/offer/OfertaScrollerTemplate";
import Workshop from " @/domains/workshops/Workshop"
import EventsHeadlline from " @/domains/events/EventsHeadline"
import Catering from " @/domains/catering/Catering"
import { catering } from " @/domains/catering/data/cateringData"
import Concepts from " @/domains/concepts/Concepts"
import { concepts } from " @/domains/concepts/data/konceptyData"
import Recipes from " @/domains/recipes/Recipes";
import Contact from " @/domains/contact/Contact";

export default function Page() {
  return (
    <div>
      {/* <NavigationBar /> */}
      <main>
        <HashScrollController resetOnReload />
        <div  className="md:hidden">
        <OverlayWave/>
        </div>
        <Header />
        <About />
        <Offer/>
        <Workshop/>
        <WorkshopScroller items={workshops} bgColour="bg-blue-mid1" headlineColour="text-cocoa-900"/>
        <EventsHeadlline/>
        <WorkshopScroller items={events} bgColour="bg-cocoa-900" headlineColour="text-blue-mid1" />
        <Catering/>
        <WorkshopScroller items={catering} bgColour="bg-blue-mid1" headlineColour="text-cocoa-900" />
        <Concepts/>
         <WorkshopScroller items={concepts} bgColour="bg-cocoa-900" headlineColour="text-blue-mid1"/>
         <Recipes/>
         <Contact/>
     
        {/* <Workshop/> */}
      </main>
    </div>
  );
}
