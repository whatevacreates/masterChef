import Link from "next/link";
import Arrow from "../../shared/components/arrow"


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

  <ul className="text-light2 font-sans flex flex-col mt-8 justify-center text-center  items-center text-3xl font-bold tracking-wide">
  <li><a href="/#about" className="hover:text-sky-500 transition-colors">Kim jestem</a></li>
  <li>
    
    <ul className="space-y-4 mt-4  text-sand-200 mt-6">
      <li><a href="#oferta" className="hover:text-sky-500 transition-colors">Współpracujmy:</a><Arrow className="w-2 h-2"/></li>
      <li><a href="#warsztaty" className="hover:text-sky-400 transition-colors">Warsztaty</a></li>
      <li><a href="#eventy" className="hover:text-sky-400 transition-colors">Eventy</a></li>
      <li><a href="#catering" className="hover:text-sky-400 transition-colors">Catering</a></li>
      <li><a href="#szkolenia" className="hover:text-sky-400 transition-colors">Szkolenia</a></li>
      <li><a href="#koncepty" className="mb-6 hover:text-sky-400 transition-colors">Koncepty</a></li>
    </ul>
  </li>
  <ul className="mt-8 space-y-4">
  <li><a href="#przepisy" className="mt-6 hover:text-sky-500 transition-colors">Przepisy</a></li>
  <li><a href="#lifestyle" className="hover:text-sky-500 transition-colors">Lifestyle</a></li>
</ul></ul>
</main>
  );
}
