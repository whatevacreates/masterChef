import Image from "next/image";
import Script from "next/script";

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
  steps,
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

  return (
    <article className="bg-sand-200 text-cocoa-700">
      {/* SEO */}
      <Script
        id="recipe-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Head */}
      <header className="mx-auto max-w-[880px] px-5 sm:px-6 md:px-8 pt-10 pb-6 text-center">
        {/* tiny waves accent (optional) */}
        <div className="flex justify-end mb-2">
          <svg width="76" height="24" viewBox="0 0 76 24" className="text-blue-mid1">
            <path d="M2 12c6 0 6-8 12-8s6 8 12 8 6-8 12-8 6 8 12 8 6-8 12-8"
                  fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </div>

        <h1 className="font-display text-blue-mid1 text-4xl sm:text-5xl leading-tight tracking-tight">
          {title}
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-cocoa-700/90">
          Porcje: <span className="font-semibold text-cocoa-700">{servings}</span> ·
          &nbsp;Piekarnik: <span className="font-semibold text-cocoa-700">{oven}</span> ·
          &nbsp;Czas: <span className="font-semibold text-cocoa-700">{time}</span>
        </p>
      </header>

      {/* Hero (simple, soft) */}
      {hero && (
        <figure className="mx-auto max-w-[880px] px-5 sm:px-6 md:px-8 mb-10">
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

      {/* Ingredients */}
      <section className="flex mx-auto max-w-[760px] px-5 sm:px-6 md:px-8 mb-10 items-center">
        <h2 className="text-blue-mid1 text-2xl sm:text-3xl font-display mb-3">Składniki</h2>
        <ul className="space-y-2 text-lg">
          {ingredients.map((ing, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-mid1" />
              <span>{ing}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-[760px] px-5 sm:px-6 md:px-8 pb-14">
        <h2 className="text-blue-mid1 text-2xl sm:text-3xl font-display mb-4">Przygotowanie</h2>

        <ol className="space-y-7">
          {steps.map((step, idx) => (
            <li key={idx}>
              <p className="text-blue-mid1 font-display text-xl mb-2">
                {idx + 1}. {step.title}
              </p>
              <ul className="space-y-2 text-lg">
                {step.items.map((t, j) => (
                  <li key={j} className="flex gap-3 items-start">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-mid1" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* footer hashtag, quiet */}
        <div className="mt-10 text-center">
          <span className="inline-block rounded-full px-3 py-1 text-blue-mid1 bg-blue-mid1/10 text-sm font-semibold">
            {hashtag}
          </span>
        </div>
      </section>
    </article>
  );
}
