"use client";

import Link from "next/link";

export default function NavigationBar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 bg-primary backdrop-blur border-b">
      <nav className="mx-auto max-w-[1000px] px-4 h-14 flex items-center justify-between">
        <Link href="#home" className="font-mighty">MATEUSZ ZIElonKa</Link>
        <ul className="flex gap-4 text-sm">
          <li><a href="#about" className="hover:text-blue-mid1 underline-offset-4">O mnie</a></li>
          <li><a href="#offer" className="hover:text-blue-mid1 underline-offset-4">Oferta</a></li>
          <li><a href="#contact" className="hover:text-blue-mid1 underline-offset-4">Kontakt</a></li>
        </ul>
      </nav>
    </header>
  );
}
