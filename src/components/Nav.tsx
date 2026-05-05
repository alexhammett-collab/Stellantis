"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a2d6b]/95 backdrop-blur-xl border-b border-[rgba(201,168,76,0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src="/stellantis-logo-blue.jpg"
            alt="Stellantis"
            className="h-8 w-auto rounded"
          />
          <span className="text-[rgba(201,168,76,0.3)] text-xs font-light">×</span>
          <img
            src="/cognition-logo.png"
            alt="Cognition"
            className="h-6 w-auto opacity-90"
          />
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["The Shift", "Product Suite", "The Precedent", "Programmes", "Use Cases"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs tracking-widest uppercase text-[rgba(240,236,228,0.5)] hover:text-[#c9a84c] transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-[rgba(240,236,228,0.7)] transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[rgba(240,236,228,0.7)] transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[rgba(240,236,228,0.7)] transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#1a2d6b]/98 backdrop-blur-xl border-t border-[rgba(201,168,76,0.1)] px-6 py-4 flex flex-col gap-4">
          {["The Shift", "Product Suite", "The Precedent", "Programmes", "Use Cases"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm tracking-widest uppercase text-[rgba(240,236,228,0.7)] hover:text-[#c9a84c] transition-colors py-1"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
