"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import DocEyeOpen from " @/shared/icons/DocEyeOpen";
import DocEyeClose from " @/shared/icons/DocEyeClose";

// lazy-load heavy details when opened
const Dish1 = dynamic(() => import("./Dish1"), { ssr: false });

type Props = {
  title: string;
  defaultOpen: boolean;
};

export default function RecipeStripe({ title, defaultOpen = false}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  
  const toggle = () => setOpen(o => !o);

  return (
    <div className="w-full">
      {/* stripe button */}
      <div className="w-full">
  {/* stripe button */}
  <button
    type="button"
    onClick={toggle}
    className="w-full bg-ink-800 flex justify-center items-center
               hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
    aria-expanded={open}
    aria-controls="recipe-panel"
  >
    <div className={`flex items-center justify-center gap-4 ${open ? "hidden" : ""} `}>
      <DocEyeOpen className="w-36 h-36 text-blue-mid1" />
    </div>
    <div className={`flex items-center justify-center gap-4 ${open ? "" : "hidden" }`}>
      <DocEyeClose className="w-36 h-36 text-blue-mid1" />
    </div>
  </button>
</div>

      {/* collapsible details */}
      <div
        id="recipe-panel"
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr] mt-4" : "grid-rows-[0fr]"} `}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          {open && (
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
          )}
        </div>
      </div>
    </div>
  );
}
