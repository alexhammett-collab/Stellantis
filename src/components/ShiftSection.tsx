"use client";

const PARADIGM_ITEMS = [
  {
    old: "Headcount as the unit of delivery",
    new: "Autonomous agents as virtual engineering capacity",
  },
  {
    old: "Bottlenecked by sprint velocity",
    new: "Parallelised execution across every initiative simultaneously",
  },
  {
    old: "Security fixes queued behind feature work",
    new: "CVE remediation running asynchronously as a background programme",
  },
  {
    old: "Legacy modernisation: multi-year budget items",
    new: "Legacy transformation in weeks, not years",
  },
  {
    old: "Vibe coding as a risk",
    new: "Vibe coding as a controlled, audited flow from IDE to deployment",
  },
];

export default function ShiftSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="the-shift">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
            <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">The Paradigm Shift</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gold-gradient">A New Class</span>
            <br />
            <span className="text-[rgba(240,236,228,0.85)]">of Engineering Resource</span>
          </h2>
          <p className="text-lg text-[rgba(240,236,228,0.5)] max-w-2xl mx-auto leading-relaxed">
            Cognition is not a productivity tool. It is a virtual engineering resource that operates
            at programme scale, applying the levers of cost, speed, and quality to initiatives
            that traditionally required years and armies of people.
          </p>
        </div>

        <div className="grid gap-4">
          {PARADIGM_ITEMS.map((item, i) => (
            <div
              key={i}
              className="luxury-card rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[rgba(240,236,228,0.07)] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[rgba(240,236,228,0.25)]" />
                </div>
                <div>
                  <div className="text-xs tracking-widest text-[rgba(240,236,228,0.3)] uppercase mb-1">Before</div>
                  <p className="text-[rgba(240,236,228,0.5)] text-sm leading-relaxed">{item.old}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 md:pl-8 md:border-l border-[rgba(201,168,76,0.15)]">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[rgba(201,168,76,0.12)] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                </div>
                <div>
                  <div className="text-xs tracking-widest text-[#c9a84c] uppercase mb-1">With Cognition</div>
                  <p className="text-[rgba(240,236,228,0.85)] text-sm leading-relaxed font-medium">{item.new}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 luxury-card rounded-2xl p-6 md:p-10 text-center">
          <p className="text-xl md:text-3xl font-light text-[rgba(240,236,228,0.85)] leading-relaxed max-w-3xl mx-auto">
            "Only{" "}
            <span className="gold-gradient font-semibold">20% of engineering time</span>{" "}
            is spent writing code. The rest goes into planning, reviewing, maintaining and firefighting. Cognition's suite
            addresses <em>all of it</em>. Not just the coding."
          </p>
          <p className="mt-4 text-xs tracking-widest text-[rgba(240,236,228,0.3)] uppercase">
            Microsoft Research, Developer Productivity Study, 2024
          </p>
        </div>
      </div>
    </section>
  );
}
