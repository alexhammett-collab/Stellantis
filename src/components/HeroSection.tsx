"use client";

const BRANDS = [
  { name: "Jeep", emoji: "🏔", color: "#2d5016", accent: "#7ab648" },
  { name: "RAM", emoji: "🐏", color: "#1a1a2e", accent: "#c8102e" },
  { name: "Dodge", emoji: "⚡", color: "#1a0a0a", accent: "#e31837" },
  { name: "Chrysler", emoji: "◆", color: "#0a0a1a", accent: "#c9a84c" },
  { name: "Fiat", emoji: "●", color: "#1a0a0a", accent: "#e31837" },
  { name: "Alfa Romeo", emoji: "⬡", color: "#0a1a0a", accent: "#8d0001" },
  { name: "Maserati", emoji: "𝙼", color: "#0a0a1a", accent: "#003087" },
  { name: "Peugeot", emoji: "⬤", color: "#0a0a12", accent: "#1a1a5e" },
  { name: "Citroën", emoji: "◇", color: "#0a100a", accent: "#c8102e" },
  { name: "DS", emoji: "◈", color: "#12100a", accent: "#b5993a" },
  { name: "Opel", emoji: "◎", color: "#0a0a0a", accent: "#e6c619" },
  { name: "Lancia", emoji: "✦", color: "#0a0a1a", accent: "#003087" },
  { name: "Abarth", emoji: "✦", color: "#1a0a00", accent: "#f59b00" },
  { name: "Vauxhall", emoji: "◉", color: "#0a0a0a", accent: "#c8102e" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" id="hero">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=1800&q=80&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0" style={{ background: "rgba(6,9,15,0.72)" }} />
      <div className="absolute inset-0 grid-overlay" />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-64"
        style={{
          background: "linear-gradient(to top, #1a2d6b 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-16 text-center">
        {/* Logo lockup */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <img
            src="/stellantis-logo-blue.jpg"
            alt="Stellantis"
            className="h-12 md:h-16 w-auto rounded-md"
          />
          <span className="text-[rgba(201,168,76,0.3)] text-xl font-thin">×</span>
          <img
            src="/cognition-logo.png"
            alt="Cognition"
            className="h-10 md:h-14 w-auto opacity-90"
          />
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.05)] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
          <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">
            Strategic Engineering Brief
          </span>
        </div>

        <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 max-w-5xl leading-[1.05]">
          <span className="gold-gradient">Engineering</span>
          <br />
          <span className="text-[rgba(240,236,228,0.9)]">Without Limits</span>
        </h1>

        <p className="text-lg md:text-xl text-[rgba(240,236,228,0.55)] max-w-3xl leading-relaxed mb-4">
          A new class of AI engineering resource, not a tool for developers,
          but a strategic lever for Stellantis programmes.
        </p>
        <p className="text-base text-[rgba(240,236,228,0.4)] max-w-2xl leading-relaxed mb-14">
          Cognition's product suite: Windsurf, Devin, Devin CLI and Devin PR Review. It represents
          a fundamental shift in how global automotive organisations deploy engineering capacity
          across cost, speed, quality and risk.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="brand-chip px-4 py-2 rounded-full cursor-default"
              style={{
                borderColor: `${brand.accent}33`,
              }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-[rgba(240,236,228,0.7)]">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2">
          <a
            href="#the-shift"
            className="flex flex-col items-center gap-2 text-[rgba(201,168,76,0.5)] hover:text-[#c9a84c] transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Explore</span>
            <svg
              className="w-5 h-5 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full overflow-x-hidden pb-8">
        <div className="flex gap-8 items-center px-6 justify-center flex-wrap">
          {["14 Brands", "30+ Countries", "Global R&D Estate", "Multi-Platform Architecture"].map(
            (stat) => (
              <div key={stat} className="text-center">
                <div className="text-xs tracking-widest text-[rgba(240,236,228,0.35)] uppercase">
                  {stat}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
