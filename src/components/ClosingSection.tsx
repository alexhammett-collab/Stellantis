"use client";

const PRINCIPLES = [
  {
    number: "I",
    title: "Engineering capacity is a strategic lever, not a headcount decision",
    detail: "Cognition's virtual engineers operate at the programme level, applied to initiatives by leadership, not allocated by HR.",
  },
  {
    number: "II",
    title: "Speed and safety are no longer in tension",
    detail: "The Windsurf to Devin to Review pipeline delivers velocity with governance built in, not bolted on after the fact.",
  },
  {
    number: "III",
    title: "Technical debt is a policy choice, not a consequence",
    detail: "With autonomous agents available, the decision to carry legacy risk is explicit, not inevitable.",
  },
  {
    number: "IV",
    title: "The bottleneck shifts from writing to deciding",
    detail: "When Cognition handles execution, human engineers focus on architecture, judgement, and quality: the work only they can do.",
  },
  {
    number: "V",
    title: "First-mover advantage in automotive AI engineering is real and finite",
    detail: "Mercedes-Benz has deployed. The window to establish Stellantis as the definitive AI-engineering-first automotive group is open. And finite.",
  },
];

export default function ClosingSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="principles">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
            <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">Strategic Principles</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[rgba(240,236,228,0.9)]">Five Principles</span>
            <br />
            <span className="gold-gradient">for Engineering Leadership</span>
          </h2>
        </div>

        <div className="space-y-4 mb-20">
          {PRINCIPLES.map((p) => (
            <div key={p.number} className="luxury-card rounded-2xl p-6 flex items-start gap-6 hover:border-[rgba(201,168,76,0.3)] transition-all duration-300">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
                <span className="text-sm font-bold text-[#c9a84c]">{p.number}</span>
              </div>
              <div>
                <h3 className="font-semibold text-[rgba(240,236,228,0.9)] mb-1.5 text-lg leading-snug">{p.title}</h3>
                <p className="text-sm text-[rgba(240,236,228,0.5)] leading-relaxed">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-3xl p-6 md:p-16 text-center relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(13,19,32,0.98) 50%, rgba(201,168,76,0.05) 100%)",
            border: "1px solid rgba(201,168,76,0.25)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.15) 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10">
            <div className="section-divider mx-auto mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gold-gradient">Stellantis</span>
              <br />
              <span className="text-[rgba(240,236,228,0.9)]">Built for This Moment</span>
            </h2>
            <p className="text-lg text-[rgba(240,236,228,0.6)] max-w-2xl mx-auto leading-relaxed mb-4">
              Fourteen brands. Thirty countries. Five decades of engineering ambition. And now a virtual engineering resource that can work across every programme, every platform, and every initiative simultaneously.
            </p>
            <p className="text-base text-[rgba(240,236,228,0.4)] max-w-xl mx-auto leading-relaxed mb-10">
              Cognition doesn't replace Stellantis engineers. It gives them the leverage to do
              the work that only humans can do, at the scale that only AI can enable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://cognition.ai/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide text-[#1a2d6b] transition-all duration-200 hover:scale-105"
                style={{ background: "linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)" }}
              >
                Speak with Cognition Enterprise
              </a>
              <a
                href="https://devin.ai/enterprise"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide border border-[rgba(201,168,76,0.4)] text-[#c9a84c] hover:bg-[rgba(201,168,76,0.08)] transition-all duration-200"
              >
                Explore Devin Enterprise
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="section-divider" />
          <p className="text-xs text-[rgba(240,236,228,0.2)] text-center max-w-lg">
            This strategic brief was prepared to explore the alignment between Cognition's product suite
            and Stellantis engineering programmes. All capability descriptions are based on publicly
            available Cognition documentation and the Mercedes-Benz partnership announcement, 2025.
          </p>
          <div className="flex items-center gap-6 mt-2">
            <span className="text-xs tracking-widest text-[rgba(240,236,228,0.25)] uppercase">Stellantis Group</span>
            <span className="text-[rgba(201,168,76,0.2)]">×</span>
            <span className="text-xs tracking-widest text-[rgba(240,236,228,0.25)] uppercase">Cognition AI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
