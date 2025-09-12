"use client";


export default function Header() {
  return (
    <section
      id="home"
      className="relative h-[760px] w-full overflow-hidden"
    >
      {/* BG video/image */}
      <video
  src="/videos/HEADER.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
/>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Top bar: name + waves */}
      <div className="bg-cream absolute left-4 top-4 right-4 flex items-center justify-between">
        <div className="text-white font-extrabold tracking-wide text-[24px]">
          MATEUSZ ZIELONKA
        </div>
        <Waves className="w-14 h-10 text-white" />
      </div>

      {/* Flower doodle (top-left) */}
      <Flower className="absolute left-6 top-[120px] w-12 h-12 text-[#B7D4FF]" />

      {/* Center title */}
      <div className="absolute inset-x-0 top-[220px] text-center px-6">
        <h1 className="text-white font-black leading-[1.05] [text-shadow:0_2px_0_rgba(0,0,0,.25)] text-[42px]">
          SKA<span className="inline-block -rotate-3">tE</span> LOVE
          <br /> FOOD
        </h1>
      </div>

      {/* Knife/person doodle in front */}
      <ChefDoodle className="absolute left-1/2 -translate-x-1/2 bottom-[140px] w-40 h-40 text-white" />
    </section>
  );
}

/* --- simple doodles (SVG as React components) --- */
function Waves({ className = "" }) {
  return (
    <svg viewBox="0 0 64 32" className={className} fill="none">
      <path d="M4 8c6 6 14 6 20 0s14-6 20 0 14 6 20 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M4 20c6 6 14 6 20 0s14-6 20 0 14 6 20 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}
function Flower({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <circle cx="32" cy="32" r="6" />
        {[0,45,90,135,180,225,270,315].map(a=>(
          <line key={a} x1="32" y1="10" x2="32" y2="2" transform={`rotate(${a} 32 32)`}/>
        ))}
      </g>
    </svg>
  );
}
function ChefDoodle({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 12c16 0 22 12 22 18 0 10-44 10-44 0 0-6 6-18 22-18z" />
        <path d="M40 64c-10 18 8 34 20 34s30-16 20-34c-8-14-32-14-40 0z" />
        <path d="M60 40v20" />
      </g>
    </svg>
  );
}
