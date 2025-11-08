"use client";
import Image from "next/image";
// import Waves from "./Waves";
import WavesAnimated from "../../shared/ui/WavesAnimated";
import Flower from "./Flower";
import RubberManCutting from "../../shared/illustrations/RubberGuyCutting/RubberGuyCutting";
import RubberManCuttingFilled from "../../shared/illustrations/RubberGuyCutting/RubberGuyCuttingFilled";
import Link from "next/link"
import Navbar from "./Navbar";
import AnimatedTitle from "./AnimatedHeadline";
import AnimatedFlower from "./RotatingFlower"
import SingleWaveMenu from "./SingleWaveMenu";

export default function Header() {




  return (
    <>
    
      {/* MOBILE HERO (≤ md) */}
      <section id="home" className="relative h-170 w-full overflow-hidden md:h-200">
// Mobile hidden, tablet/desktop visible
<div className="hidden md:flex fixed top-0 left-0 w-full h-20 bg-sea-600 text-light2 
                items-center justify-around z-50">
  <Navbar/>
  <SingleWaveMenu/>
</div>
{/* spacer so content isn’t covered by the fixed bar */}
<div className="hidden md:block h-20" />


       <div className="absolute inset-0 flex w-full h-full">
 {/* --- VIDEO BACKGROUND --- */}
{/* Mobile: one full-width video */}
<video
  src="/videos/HEADER.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 w-full h-full object-cover md:hidden"
/>

{/* Desktop: three videos side by side */}
<div className="hidden md:flex absolute inset-0 w-full h-full">
  <video
    src="/videos/HEADER.mp4"
    autoPlay
    muted
    loop
    playsInline
    className="w-1/4 h-full object-cover"
  />
  <video
    src="/videos/HEADER.mp4"
    autoPlay
    muted
    loop
    playsInline
    className="w-1/2 h-full object-cover"
  />
  <video
    src="/videos/HEADER.mp4"
    autoPlay
    muted
    loop
    playsInline
    className="w-1/4 h-full object-cover"
  />
</div>

</div>
        <div className="absolute inset-0 bg-black/45" />

        {/* Top bar */}
        <div className="absolute inset-x-4 top-4 flex items-center gap-3">
  
</div>
     
    {/* Flower — fully independent */}
        <AnimatedFlower
          // className="
          //   absolute z-20
          //   left-6 bottom-[10rem]  
          //   w-12 h-12    
          //   pointer-events-none md: w-24 md: h-24 
          // "
        />
        {/* Center title */}
        <div className="absolute inset-x-0 top-[38%] text-center ">
          <div className="absolute inset-x-0 top-[38%] text-center">
  <div className="absolute inset-x-1 top-[38%] text-center">
  <h1 className="m-0 font-display text-light2 text-display-5xl md:text-[8rem] leading-none">
    skAtE
  </h1>
  <h1 className="-mt-[1.8rem] md:-mt-[3.5rem] m-0 font-display text-light2 text-display-5xl md:text-[8rem] leading-none">
    love
  </h1>
  <h1 className="-mt-[1.8rem] md:-mt-[3.5rem] m-0 font-display text-light2 text-display-5xl md:text-[8rem] leading-none">
    Food
  </h1>
</div>

</div>

           {/* <h1 className="font-display text-display-5xl text-light2 md:text-[8rem]">
           skAtE · love · Food
           
          </h1>   */}
          {/* <AnimatedTitle/> */}
        </div> 

      
       
      </section>

    </>
  );
}
