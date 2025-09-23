import RubberGuyCutting from "../../shared/illustrations/RubberGuyCutting/RubberGuyCutting";
import RubberGuyCuttingFilled from "../../shared/illustrations/RubberGuyCutting/RubberGuyCuttingFilled";
import Image from "next/image";
import Benchmarks from "../benchmarks/Benchmarks"

export default function About() {
  return (
    <section id="about" className="bg-sand-200 w-full">
      <div className="w-full pt-6 ">
        {/* guy (left) + hej (right) — in normal flow */}
        <div className="grid grid-cols-[auto_1fr] items-end gap-4  px-10">
          <div className="relative w-40 select-none pointer-events-none">
            <RubberGuyCuttingFilled className="absolute inset-0 text-sand-200" />
            <RubberGuyCutting className="relative text-blue-mid1" />
          </div>
          <h2 className="font-display text-display-5xl text-blue-mid1">hej,</h2>
        </div>

        {/* text */}
        <p className="font-sans font-bold text-body  mt-6 max-w-prose mx-4 text-center text-cocoa-700">
          jestem Mateusz Zielonka – Surfer Chef. Gotowanie zawsze było moją pasją,
          choć długo nie wiedziałem, że można z tego żyć. W 2017 roku wygrałem
          MasterChefa Polska i od tamtej pory kuchnia to moja codzienność.
          <br /><br />
          Uwielbiam proste składniki, świeże smaki i dobrą energię przy stole.
          Poza kuchnią szukam inspiracji na fali, rowerze i w podróży.
          <br /><br />
          To miejsce stworzyłem, żeby dzielić się tym, co kocham najbardziej –
          jedzeniem i pasją do życia.
        </p>

        {/* photo at the bottom — single wrapper, no overflow, no crop */}
        <div className="mt-8 relative">
          <Image
            src="/images/mateusz.png"
            alt="Mateusz przy pracy"
            width={800}                /* keep real aspect; adjust numbers */
            height={1000}
            className="mx-auto w-full max-w-[520px] h-auto translate-y-[2px]"
            priority={false}
          />
        </div>
        <div className="block m-0 leading-non">
        <Benchmarks className="translate-y-[2px]"/>
        </div>
      </div>
    </section>
  );
}
