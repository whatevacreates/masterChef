import RubberManCutting from "../../shared/illustrations/RubberManCutting";
import RubberManCuttingFilled from "../../shared/illustrations/RubberManCuttingFilled";
import Image from "next/image";

export default function Workshop() {
  return (
    <section id="about" className="bg-ink-800 w-full">
      <div className="mx-auto max-w-[1000px] px-4 py-10">
        {/* guy (left) + hej (right) — in normal flow */}
        <div className="grid grid-cols-[auto_1fr] items-end gap-4">
          
          <h2 className="font-display text-display-5xl text-blue-mid1">Warsztaty</h2>
        </div>

        {/* text */}
        <p className="font-sans font-bold text-body  mt-6 max-w-prose mx-4 text-center text-sand-200">
         Współpracuję z markami, firmami i osobami prywatnymi, tworząc wyjątkowe doświadczenia kulinarne. Stawiam na autentyczność, świeżość i dobrą energię przy stole – od warsztatów i eventów po catering, szkolenia i koncepty. W zakres mojej współpracy wchodzą właśnie te obszary, a poniżej znajdziesz szczegółowe elementy oferty.
        </p>
      </div>
      <div className="mt-10 relative">
                <Image
                  src="/images/invest_komfort_x_dom_kultury_chalupy_6.jpg"
                  alt="Mateusz przy pracy"
                  width={920}                /* keep real aspect; adjust numbers */
                  height={1021}
                  className="mx-auto w-full max-w-[520px] h-auto"
                  priority={false}
                />
              </div>
    </section>
  );
}