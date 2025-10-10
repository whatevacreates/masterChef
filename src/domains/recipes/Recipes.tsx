"use client"
import AnimatedMonk from " @/shared/illustrations/FlyingMonk/AnimatedMonk";
import AnimatedVeggiesUp from " @/shared/illustrations/veggiesUpDown/AnimatedVeggiesUp";
import SmartVideo from " @/shared/templates/videos";
import RecipeStripe from "./ShowRecipeStripe";
import GuyForJoggling from " @/shared/illustrations/JogglingGuy/GuyForJoggling";
import VeggiesWaveOrdered from " @/shared/illustrations/JogglingGuy/JogglingScene";

export default function Recipes() {
  return (
    <section id="offer" className="bg-ink-800 w-full pt-10">
      {/* <div className="relative mx-auto flex items-center justify-center w-full py-4">
        <AnimatedMonk className="block w-68 text-blue-mid1 p-16" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-6">
          <AnimatedVeggiesUp className="w-92 text-blue-mid1 p-16" />
        </div>
      </div> */}

       <div className="relative mx-auto flex items-center justify-center w-full py-4">
         <div className="pointer-events-none -translate-y-[100px] absolute inset-0 flex items-center justify-center pt-6">
           <VeggiesWaveOrdered className="w-[50%] h-auto" total={10} />
        </div> 
        <GuyForJoggling className="block w-88 translate-y-[50px] text-blue-mid1 p-16" />
        
      </div>

      <div className="mx-auto w-full px-4 py-4">
        <div className="flex items-center w-full justify-center text-center ">
          <h2 className="font-display text-display-5xl text-blue-mid1">Przepisy</h2>
        </div>
        <p className="font-sans font-bold text-body mt-6 max-w-prose mx-4 text-center text-light2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>


<div className="relative w-full flex justify-center">
  {/* Video */}
  <SmartVideo
    webm="/videos/szakszuka.webm"
    mp4="/videos/szakszuka.mp4"
    width={480}
    height={480}
    className="w-full h-auto"
  />

  {/* Title overlay */}
  {/* <h1 className="absolute inset-0 flex items-center justify-center font-display text-5xl  text-white z-10">
    Szakszuka
  </h1> */}
</div>


<div className="w-full">
      <RecipeStripe
        title="Szakszuka"
        defaultOpen={false}/>
    </div>


    <div className="relative w-full flex justify-center">
  {/* Video */}
  <SmartVideo
    webm="/videos/szakszuka.webm"
    mp4="/videos/szakszuka.mp4"
    width={480}
    height={480}
    className="w-full h-auto"
  />

  {/* Title overlay */}
  {/* <h1 className="absolute inset-0 flex items-center justify-center font-display text-5xl  text-white z-10">
    Szakszuka
  </h1> */}
</div>


<div className="w-full">
      <RecipeStripe
        title="Szakszuka"
        defaultOpen={false}/>
    </div>

    
    </section>
  );
}
