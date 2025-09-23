//import FloatingManWithVeggies from "../../shared/illustrations/FloatingGuyWithVeggies";
import AnimatedGuyAndVeggies from " @/shared/illustrations/FlyingMonk/AnimatedFloatingGuyWrapper";
import FloatingGuyWithVeggies from " @/shared/illustrations/FlyingMonk/FloatingGuyWithVeggies";
import AnimatedMonk from " @/shared/illustrations/FlyingMonk/AnimatedMonk";
import AnimatedAura from " @/shared/illustrations/AmbientStrokes/AnimatedAura";

export default function Offer() {
  return (
    <section id="offer" className="bg-ink-800 w-full pt-10">
        <div className="relative flex w-full justify-center items-center w-40 select-none pointer-events-none  pt-4">

{/* <FloatingGuyWithVeggies className="w-72 md:w-72 h-auto py-10" />  */}

       <AnimatedMonk className="w-54 text-blue-mid1 py-10" />
       <div className="pointer-events-none absolute inset-0 grid place-items-center z-10">
       <AnimatedAura className="w-40 translate-y-(-8) text-blue-mid1 py-10"/>
        </div>
          </div>
      <div className="mx-auto w-full px-4 py-10">
        {/* guy (left) + hej (right) — in normal flow */}
        <div className="flex items-center w-full justify-center text-center ">
          
          <h2 className="font-display text-display-5xl text-blue-mid1">współpraca</h2>
        </div>

        {/* text */}
        <p className="font-sans font-bold text-body  mt-6 max-w-prose mx-4 text-center text-light2">
         Współpracuję z markami, firmami i osobami prywatnymi, tworząc wyjątkowe doświadczenia kulinarne. Stawiam na autentyczność, świeżość i dobrą energię przy stole – od warsztatów i eventów po catering, szkolenia i koncepty. W zakres mojej współpracy wchodzą właśnie te obszary, a poniżej znajdziesz szczegółowe elementy oferty.
        </p>
      </div>
    </section>
  );
}
