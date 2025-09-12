import RubberManCutting from "../../shared/illustrations/RubberManCutting";
import RubberManCuttingFilled from "../../shared/illustrations/RubberManCuttingFilled";


export default function About() {
  return (
    <section id="about" className="py-10 px-2  mx-auto max-w-[1000px] bg-sand-200 text-center">
      <h2 className="text-h1 font-semibold text-blue-mid1">hej,</h2>
      <p className="text-cocoa-700 mt-4 max-w-prose mx-6">
       jestem Mateusz Zielonka – Surfer Chef. Gotowanie zawsze było moją pasją, choć długo nie wiedziałem, że można z tego żyć. W 2017 roku wygrałem MasterChefa Polska i od tamtej pory kuchnia to moja codzienność.

Uwielbiam proste składniki, świeże smaki i dobrą energię przy stole. Poza kuchnią szukam inspiracji na fali, rowerze i w podróży.

To miejsce stworzyłem, żeby dzielić się tym, co kocham najbardziej – jedzeniem i pasją do życia.
      </p>

              <RubberManCutting
  className="
    text-blue-mid1
    absolute left-1/2 -translate-x-1/2
    bottom-0 translate-y-1      
    w-40 h-auto z-20 pointer-events-none
  "
/>
<RubberManCuttingFilled
  className="
    absolute left-1/2 -translate-x-1/2
    bottom-0 translate-y-1
    w-40 h-auto z-19 pointer-events-none
  "
/>
    </section>
  );
}
