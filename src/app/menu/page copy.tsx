import Link from "next/link";
import Arrow from "../../shared/components/Arrow"


export default function Page() {
  return (
    <main className="bg-blue-dark min-h-screen w-full text-blue-mid1 p-8 tracking-wide">
  <div className="flex justify-end">
    <Link href="/" aria-label="Close menu">
      <svg
        viewBox="0 0 16.4 16.4"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="14.9" y1="1.5" x2="1.5" y2="14.9" />
        <line x1="14.9" y1="14.9" x2="1.5" y2="1.5" />
      </svg>
    </Link>
  </div>

  <ul className="text-light2 font-sans flex flex-col mt-8 justify-left text-2xl font-bold tracking-wide space-y-4">
  <li className="flex justify-left items-center gap-2">
    <a href="/#about" className="hover:text-sky-500 transition-colors">
      O mnie
    </a> <Arrow className="w-6 h-2" />
  </li>

  <ul className="text-light2 justify-left mt-6 space-y-4">
    {/* <li className="flex justify-center items-center gap-2">
      <a href="#oferta" className="text-blue-mid1 hover:text-sky-500 transition-colors">Współpracujmy</a>
    </li> */}
    <li className="flex justify-left items-center gap-2">
      <a href="#warsztaty" className="hover:text-sky-500 transition-colors">Warsztaty</a>
      <Arrow />
    </li>
    <li className="flex items-center gap-2">
      <a href="#eventy" className="hover:text-sky-500 transition-colors">Eventy</a>
      <Arrow  />
    </li>
    <li className="flex items-center gap-2">
      <a href="#catering" className="hover:text-sky-500 transition-colors">Catering</a>
      <Arrow className="w-6 h-2" />
    </li>
    <li className="flex  items-center gap-2">
      <a href="#szkolenia" className="hover:text-sky-500 transition-colors">Szkolenia</a>
      <Arrow className="w-6 h-2" />
    </li>
    <li className="flex items-center gap-2">
      <a href="#koncepty" className="hover:text-sky-500 transition-colors">Koncepty</a>
      <Arrow className="w-6 h-2" />
    </li>
  </ul>

  <ul className="mt-8 space-y-4">
    <li className="flex items-center gap-2">
      <a href="#przepisy" className="hover:text-sky-500 transition-colors">Przepisy</a>
      <Arrow className="w-6 h-2" />
    </li>
    <li className="flex items-center gap-2">
      <a href="#lifestyle" className="hover:text-sky-500 transition-colors">Lifestyle</a>
      <Arrow className="w-6 h-2" />
    </li>
  </ul>
</ul>

</main>
  );
}
