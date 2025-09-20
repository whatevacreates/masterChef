
import Header from "../domains/header/Header";
import About from "../domains/about/About";
import OverlayWave from "./OverlayWave";
import Offer from " @/domains/offer/Offer"
import Workshop from " @/domains/workshops/Workshops";

export default function Page() {
  return (
    <div>
      {/* <NavigationBar /> */}
      <main>
        <OverlayWave/>
        <Header />
        <About />
        <Offer/>
        <Workshop/>
      </main>
    </div>
  );
}
