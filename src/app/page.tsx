
import Header from "../domains/header/Header";
import About from "../domains/about/About";
import OverlayWave from "./OverlayWave";

export default function Page() {
  return (
    <div>
      {/* <NavigationBar /> */}
      <main>
        <OverlayWave/>
        <Header />
        <About />
        {/* other sections... */}
      </main>
    </div>
  );
}
