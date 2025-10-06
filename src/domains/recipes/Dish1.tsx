'use client';

import dynamic from "next/dynamic";
import Image from "next/image";
import Script from "next/script";
import CopyUI from " @/shared/ui/Copy"
import { useCallback, useMemo, useState } from 'react';
import { copyTextMobileSafe } from './CopyTextMobile';
import WaveLine from " @/shared/ui/WaveLine";
import DocEyeClose from " @/shared/icons/DocEyeClose";



type Step = { title: string; items: string[] };
type Hero = { src: string; alt: string; width: number; height: number };

type Dish1Props = {
  title: string;
  hashtag?: string;            // e.g. "#loveskatefood"
  servings?: string;           // "4–6"
  oven?: string;               // "180°C"
  time?: string;               // "25–30 min pieczenia"
  hero?: Hero | null;
  ingredients: string[];
  steps: Step[];
  seoDescription?: string;
};

export default function Dish1({
  title,
  hashtag = "#loveskatefood",
  servings = "4–6",
  oven = "180°C",
  time = "25–30 min pieczenia",
  hero = null,
  ingredients,
  steps = [],
  seoDescription = "Chrupiące gniazdka z ciasta filo z porem, cukinią, szpinakiem i jajkiem.",
}: Dish1Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: title,
    keywords: `${hashtag.replace("#", "")}, filo, por, cukinia, szpinak, jajko`,
    recipeCategory: "Danie główne",
    recipeCuisine: "Fusion",
    recipeYield: servings,
    image: hero ? [hero.src] : [],
    description: seoDescription,
    recipeIngredient: ingredients,
    recipeInstructions: steps.flatMap((s) => s.items),
  };


  const [copied, setCopied] = useState<null | 'ok' | 'err'>(null);
  const [close, setClose] = useState(false);

  // What we copy (adjust bullets/format to your needs)
  const toCopy = useMemo(
    () => ingredients.map((x) => `• ${x}`).join('\n'),
    [ingredients]
  );

  const toggle = () => setClose(c => !c);

  const handleCopy = useCallback(async () => {
    try {
      // await navigator.clipboard.writeText(toCopy);
      const ok = await copyTextMobileSafe(ingredients.map(x => `• ${x}`).join('\n'));
      setCopied(ok ? 'ok' : 'err');

      console.log("trying to copy");
      // setCopied('ok');
    } catch {
      setCopied('err');
    } finally {
      setTimeout(() => setCopied(null), 1200);
    }
  }, [toCopy, ingredients]);


//   const handleCopy = useCallback(async () => {
//   const ok = await copyTextMobileSafe(ingredients.map(x => `• ${x}`).join('\n'));
//   setCopied(ok ? 'ok' : 'err');
// }, [ingredients]);




    steps = [
  {
    title: "Przygotowanie farszu",
    items: [
      "Na patelni rozgrzej 1–2 łyżki masła. Dodaj pokrojony por i smaż przez kilka minut, aż zmięknie, dodaj posiekany rozmaryn.",
      "Dodaj startą cukinię i smaż przez kolejne 3–4 minuty, aż odparuje nadmiar wody.",
      "Na koniec dodaj posiekany szpinak. Dopraw solą i pieprzem. Smaż jeszcze chwilę, aż szpinak zwiędnie. Odstaw do ostudzenia.",
    ],
  },
  {
    title: "Przygotowanie ciasta filo",
    items: [
      "Rozgrzej piekarnik do 180°C.",
      "Weź jeden arkusz ciasta filo i posmaruj go roztopionym masłem.",
      "Zwiń ciasto w harmonijkę, aby uzyskać fałdy.",
      "Zawiń harmonijkę w kółko, tworząc kształt gniazdka. Do środka dodaj farsz i w środek wbij jedno jajko.",
    ],
  },
  {
    title: "Pieczenie",
    items: [
      "Ułóż wianuszki na blasze do pieczenia wyłożonej papierem pergaminowym.",
      "Posmaruj wierzch roztopionym masłem i posyp sezamem.",
      "Piecz w piekarniku przez około 25–30 minut, aż ciasto będzie złociste i chrupiące.",
    ],
  },
  {
    title: "Podanie",
    items: [
      "Po upieczeniu, pozwól szakszuce lekko ostygnąć i podawaj na ciepło.",
    ],
  },
];


 
  return (
    <article className={`bg-sand-200 text-cocoa-700 flex flex-col items-center text-center px-5 sm:px-6 md:px-8 ${close ? "hidden" : ""} `}>
      {/* SEO */}
      <Script
        id="recipe-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HEADER */}
      <header className="max-w-[880px] w-full pt-10 pb-6">
        {/* tiny waves accent */}
        {/* <div className="flex justify-center mb-4">
          <svg width="76" height="24" viewBox="0 0 76 24" className="text-blue-mid1">
            <path
              d="M2 12c6 0 6-8 12-8s6 8 12 8 6-8 12-8 6 8 12 8 6-8 12-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div> */}
       <h1 className="font-bold text-blue-mid1 text-5xl leading-tight tracking-tight">
         szakszuka
        </h1>
     <div className="grid place-items-center">
    {/* wave */}
  <WaveLine/>
</div>

        <p className="mt-4 font-sans font-bold text-blue-mid1 text-2xl sm:text-5xl leading-tight tracking-tight">
          {title}
        </p>

        <p className="mt-4 text-lg sm:text-xl text-cocoa-700/90">
          Porcje: <span className="font-semibold text-cocoa-700">{servings}</span> ·&nbsp;
          Piekarnik: <span className="font-semibold text-cocoa-700">{oven}</span> ·&nbsp;
          Czas: <span className="font-semibold text-cocoa-700">{time}</span>
        </p>
      </header>

      {/* HERO IMAGE */}
      {hero && (
        <figure className="max-w-[880px] w-full mb-10">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </figure>
      )}

      {/* INGREDIENTS */}
      <section className="font-sans font-bold max-w-[760px] w-full mb-10 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <p className="text-blue-mid1 text-2xl sm:text-3xl ">Składniki</p>
         <CopyUI
  id="copy"
  onClick={handleCopy}
  aria-label="Kopiuj składniki"
  className={
    `w-8 h-8 transition-all duration-200 ` +
    (copied === 'ok' ? 'text-light2 scale-110'   // success look
      : copied === 'err'
      ? 'text-red-600 shake-2'    // optional error look
      : 'text-blue-mid1')         // default
  }
/>
        </div>

        <ul className="space-y-2 text-lg">
          {ingredients.map((ing, i) => (
            <li key={i} className="flex justify-center items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-mid1" />
              <span>{ing}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* STEPS */}
      <section className="max-w-[760px] w-full pb-14 flex flex-col items-center text-center">
        <h2 className="text-blue-mid1 text-5xl sm:text-3xl">
          Przygotowanie
        </h2>
          <WaveLine className="mb-3"/>

<ol className="space-y-7 w-80% px-[1rem] ">
  {steps.map((step, idx) => (
    <li key={idx} className="flex flex-col items-center">
      <p className="text-blue-mid1  text-xl mb-3 font-bold">
        {idx + 1}. {step.title}
      </p>

      {/* Fix: list-none on <ul> + no padding-left */}
    <ul className="list-none m-0 p-0 space-y-3">
  {step.items.map((t, j) => (
    <li key={j} className="relative pl-6 text-lg leading-relaxed text-cocoa-700">
      {/* blue dot marker, perfectly centered to the text line */}
      <span
        aria-hidden="true"
        className="absolute left-1.5 top-[0.82em] -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-mid1"
      />
      <span className="block">{t}</span>
    </li>
  ))}
</ul>
    </li>
  ))}
</ol>
< DocEyeClose type="button" onClick={toggle} className="w-36 h-36 text-blue-mid1"/>
      </section>
    </article>
  );
}
