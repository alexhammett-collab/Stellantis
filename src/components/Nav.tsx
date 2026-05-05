"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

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
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/stellantis-logo-blue.jpg"
            alt="Stellantis"
            className="h-12 w-auto rounded"
          />
          <span className="text-[rgba(201,168,76,0.3)] text-xs font-light">×</span>
          <img
            src="/cognition-logo.png"
            alt="Cognition"
            className="h-10 w-auto opacity-90"
          />
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["The Shift", "Product Suite", "The Precedent", "Programmes", "Use Cases"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs tracking-widest uppercase text-[rgba(240,236,228,0.5)] hover:text-[#c9a84c] transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
          <span className="text-xs text-[rgba(201,168,76,0.7)] tracking-wider hidden md:block">
            Strategic Brief
          </span>
        </div>
      </div>
    </nav>
  );
}
