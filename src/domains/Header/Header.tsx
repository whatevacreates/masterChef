"use client";
import Image from "next/image";
// import Waves from "./Waves";
import WavesAnimated from "../../shared/ui/WavesAnimated";
import Flower from "./Flower";
import RubberManCutting from "../../shared/illustrations/RubberGuyCutting/RubberGuyCutting";
import RubberManCuttingFilled from "../../shared/illustrations/RubberGuyCutting/RubberGuyCuttingFilled";
import Link from "next/link"

export default function Header() {




  return (
    <>
    
      {/* MOBILE HERO (≤ md) */}
      <section id="home" className="relative h-170 w-full overflow-hidden md:hidden">
        <video
          src="/videos/HEADER.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />

        {/* Top bar */}
        <div className="absolute inset-x-4 top-4 flex items-center gap-3">
  {/* <div className="font-display text-h2 text-light2">
    MATEUSZ ZIElonKa
  </div> */}
  
{/* ----- */}
  {/* <Link href="/menu" className="inline-block ml-[40%] max-w-[10rem] w-[10rem] " prefetch>
<div aria-label="Open menu" id="burger-menu"className="inline-block ml-[60%] max-w-[10rem] w-[10rem] overflow-hidden">

  <WavesAnimated className="block w-full h-auto mt-2 ml-auto mr-4 text-light2 z-30" />
    <WavesAnimated className="block w-full h-auto mt-2 ml-auto mr-4 text-light2 z-30" />
      <WavesAnimated className="block w-full h-auto mt-2 mr-4 text-light2 z-30" />
</div></Link> */}



  {/* <WavesAnimated className="ml-auto h-auto w-20 md:w-40 lg:w-56 mt-0 mr-4" />
  <WavesAnimated className="ml-auto h-auto w-20 md:w-40 lg:w-56 mt-0 mr-4" /> */}

  
</div>
     
    {/* Flower — fully independent */}
        <Flower
          className="
            absolute z-20
            left-6 bottom-[10rem]  
            w-12 h-12    
            pointer-events-none  
          "
        />
        {/* Center title */}
        <div className="absolute inset-x-0 top-[48%] text-center ">
          <h1 className="font-display text-display-5xl text-light2 ">
           skAtE love Food
           
          </h1>
        </div>
        {/* <RubberManCutting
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
/> */}
      </section>

      {/* DESKTOP “UNDER CONSTRUCTION” (≥ md) */}
      <section className="hidden md:flex min-h-screen items-center justify-center bg-ink-800 text-ivory-50">
        <div className="text-center p-10">
          <p className="font-display text-h1">Strona w budowie</p>
          <p className="mt-3 text-h3 text-sand-200">Wersja desktop pojawi się wkrótce.</p>

          {/* Optional: link or CTA */}
          <a
            href="#home"
            className="inline-block mt-6 rounded-xl bg-sand-200 text-ink-800 px-6 py-3 font-display text-h3"
          >
            Zobacz wersję mobilną
          </a>
        </div>
      </section>
    </>
  );
}
