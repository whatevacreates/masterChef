"use client"
import AnimatedMonk from " @/shared/illustrations/FlyingMonk/AnimatedMonk";
import AnimatedVeggiesUp from " @/shared/illustrations/veggiesUpDown/AnimatedVeggiesUp";
import SmartVideo from " @/shared/templates/videos";
import Dish1 from "./Dish1";

export default function Recipes() {
  return (
    <section id="offer" className="bg-ink-800 w-full pt-10">
      <div className="relative mx-auto flex items-center justify-center w-full py-4">
        <AnimatedMonk className="block w-68 text-blue-mid1 p-16" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-6">
          <AnimatedVeggiesUp className="w-92 text-blue-mid1 p-16" />
        </div>
      </div>

      <div className="mx-auto w-full px-4 py-15">
        <div className="flex items-center w-full justify-center text-center ">
          <h2 className="font-display text-display-5xl text-blue-mid1">Przepisy</h2>
        </div>
        <p className="font-sans font-bold text-body mt-6 max-w-prose mx-4 text-center text-light2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>

{/*       
      <div className="relative flex">
        <h3 className="absolut">szakszuka</h3>

      <SmartVideo
        webm="/videos/szakszuka.webm"
        width={480}
        height={480}
        className="rounded-2xl absolut"
        loopCount={3}
      />
</div> */}



<div className="relative w-[480px]">
  <div id="recipe" className="relative w-[480px]">
  <SmartVideo
    webm="/videos/szakszuka.webm"
    mp4="/videos/szakszuka.mp4"
    width={480}
    height={480}
    className=""                
  />
</div>

  {/* <h3
    className="
      absolute inset-0 flex items-center justify-center
      text-white font-display text-4xl sm:text-5xl
      drop-shadow-lg
    "
  >
    szakszuka
  </h3> */}
</div>




      <Dish1
        title="Gniazdka z ciasta filo z porem, cukinią, szpinakiem i jajkiem"
        hero={null}
        ingredients={[
          "ciasto filo (arkusze)",
          "50 g masła (roztopionego)",
          "1 por (pokrojony)",
          "100 g małej cukinii (starta na grubych oczkach)",
          "100 g świeżego szpinaku (posiekany)",
          "świeży parmezan",
          "1 jajko",
          "sezam",
          "sól i pieprz",
        ]}
        steps={[
          { title: "Przygotowanie farszu", items: ["…", "…", "…"] },
          { title: "Przygotowanie ciasta filo", items: ["…", "…", "…"] },
          { title: "Pieczenie", items: ["…", "…", "…"] },
          { title: "Podanie", items: ["…"] },
        ]}
      />
    </section>
  );
}
