"use client"

import { useRouter } from "next/navigation";
import Link from "next/link";
import Cross from "../../shared/ui/Cross";

export default function Page() {

const router = useRouter();

  const close = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back(); // return to previous page/section (keeps scroll/hash)
    } else {
      router.push("/#top", { scroll: false }); // fallback if opened directly
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0 }));
    }
  };

 
  return (
    <main id="top" className="bg-blue-dark min-h-dvh h-full w-full text-blue-mid1 p-8 tracking-wide">
   <div className="flex justify-end">
        <button onClick={close} aria-label="Close menu">
          <Cross className="w-5 h-5 text-light2" />
        </button>
      </div>

  <ul className="text-light2 font-display flex flex-col mt-8 justify-left text-5xl font-bold tracking-wide space-y-4">
  <li className="flex justify-left items-center gap-2">
    <a id="aboout" href="/#about" className="hover:text-sky-500 transition-colors">
      o MNIE
    </a> 
    {/* <Arrow className="w-6 h-2" /> */}
  </li>

  <ul className="text-light2 justify-left mt-6">
    {/* <li className="flex justify-center items-center gap-2">
      <a href="#oferta" className="text-blue-mid1 hover:text-sky-500 transition-colors">Współpracujmy</a>
    </li> */}
    <li className="flex justify-left items-center ">
      <a href="/#workshops" className="hover:text-sky-500 transition-colors">WaRSZTATy</a>
      {/* <Arrow /> */}
    </li>
    <li className="flex items-center ">
      <a href="#events" className="hover:text-sky-500 transition-colors">EvenTy</a>
      {/* <Arrow  /> */}
    </li>
    <li className="flex items-center ">
      <a href="#catering" className="hover:text-sky-500 transition-colors">CATERInG</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
    <li className="flex  items-center ">
      <a href="#szkolenia" className="hover:text-sky-500 transition-colors">Szkolenia</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
    <li className="flex items-center ">
      <a href="#koncepty" className="hover:text-sky-500 transition-colors">Koncepty</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
  </ul>

  <ul className="mt-8">
    <li className="flex items-center">
      <a href="#przepisy" className="hover:text-sky-500 transition-colors">PrzEpisy</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
    <li className="flex items-center">
      <a href="#lifestyle" className="hover:text-sky-500 transition-colors">LiFEstyle</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
    <li className="flex items-center">
      <a href="#contact" className="hover:text-sky-500 transition-colors">koNtAKt</a>
      {/* <Arrow className="w-6 h-2" /> */}
    </li>
  </ul>
</ul>

</main>
  );
}
