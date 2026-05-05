"use client";

const HIGHLIGHTS = [
  {
    stat: "200,000+",
    label: "Lines of COBOL Analysed",
    detail: "Complete legacy codebase analysis executed in a single autonomous session",
  },
  {
    stat: "8 months → 8 days",
    label: "Modernisation Timeline Compression",
    detail: "What a human team estimated at 8 months of effort, Devin completed in 8 working days",
  },
  {
    stat: "Global",
    label: "Cross-Continent Deployment",
    detail: "Engineering teams across the US, Europe and Asia operating on the same AI platform",
  },
  {
    stat: "Full Suite",
    label: "Windsurf + Devin + Terminal",
    detail: "R&D and IT organisations running all three products in parallel across cloud-native and legacy workstreams",
  },
];

const DEPLOYMENT_AREAS = [
  {
    area: "R&D",
    tools: ["Windsurf", "Devin"],
    focus: "Cloud-native applications, microservices, modern web and mobile development",
  },
  {
    area: "IT",
    tools: ["Devin", "Devin CLI"],
    focus: "Legacy modernisation, COBOL analysis, logistics systems, cloud migration",
  },
  {
    area: "Platform Engineering",
    tools: ["Devin CLI"],
    focus: "Complex, demanding engineering tasks requiring deep infrastructure access",
  },
];

export default function MercedesSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="the-precedent">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573940340101-60e2fc3f7053?w=1800&q=80&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a2d6b 0%, rgba(6,9,15,0.93) 25%, rgba(6,9,15,0.93) 75%, #1a2d6b 100%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
              <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">Automotive Precedent</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="text-[rgba(240,236,228,0.9)]">Mercedes-Benz</span>
              <br />
              <span className="gold-gradient">Set the Standard</span>
            </h2>
            <p className="text-[rgba(240,236,228,0.6)] leading-relaxed mb-6">
              In 2025, Mercedes-Benz became the most significant automotive deployment of AI engineering
              software in history, partnering with Cognition to roll out the full product suite across
              their global R&D and IT organisations spanning multiple continents.
            </p>
            <p className="text-[rgba(240,236,228,0.5)] leading-relaxed mb-8">
              This was not a developer experiment. It was a strategic programme decision made at
              organisational level, deploying Cognition as a virtual engineering resource alongside
              human teams, not as a tool within them.
            </p>
            <div className="luxury-card rounded-2xl p-6">
              <div className="text-xs tracking-widest text-[rgba(201,168,76,0.6)] uppercase mb-3">Their Deployment Structure</div>
              <div className="space-y-4">
                {DEPLOYMENT_AREAS.map((area) => (
                  <div key={area.area} className="flex items-start gap-4">
                    <div className="flex-shrink-0 text-xs font-bold tracking-widest text-[#c9a84c] uppercase w-20 md:w-24 pt-0.5">{area.area}</div>
                    <div>
                      <div className="flex gap-1.5 mb-1 flex-wrap">
                        {area.tools.map((t) => (
                          <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-[rgba(201,168,76,0.1)] text-[#c9a84c] border border-[rgba(201,168,76,0.2)]">
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[rgba(240,236,228,0.45)]">{area.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {HIGHLIGHTS.map((h, i) => (
              <div
                key={i}
                className="luxury-card rounded-2xl p-6 border border-[rgba(201,168,76,0.15)] hover:border-[rgba(201,168,76,0.3)] transition-all duration-300"
              >
                <div className="text-3xl font-bold gold-gradient mb-1">{h.stat}</div>
                <div className="text-sm font-semibold text-[rgba(240,236,228,0.8)] mb-2">{h.label}</div>
                <p className="text-xs text-[rgba(240,236,228,0.4)] leading-relaxed">{h.detail}</p>
              </div>
            ))}

            <div
              className="rounded-2xl p-6 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.03) 100%)",
                border: "1px solid rgba(201,168,76,0.25)",
              }}
            >
              <p className="text-sm text-[rgba(240,236,228,0.7)] leading-relaxed italic">
                "Mercedes-Benz's engineering organization builds and maintains the software powering
                everything from R&D to logistics, cloud infrastructure, and enterprise operations.
                Their teams need to simultaneously ensure reliability, stability, and security
                while integrating new tools and moving with speed."
              </p>
              <div className="mt-3 text-xs tracking-widest text-[rgba(201,168,76,0.5)] uppercase">
                Cognition, Official Case Study, 2025
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 luxury-card rounded-2xl p-8 text-center">
          <p className="text-sm text-[rgba(240,236,228,0.4)] uppercase tracking-widest mb-3">The Question for Stellantis</p>
          <p className="text-2xl md:text-3xl font-light text-[rgba(240,236,228,0.8)] max-w-3xl mx-auto leading-relaxed">
            Mercedes-Benz manages one premium brand across one engineering estate.
            Stellantis manages{" "}
            <span className="gold-gradient font-semibold">fourteen brands</span>,
            across{" "}
            <span className="gold-gradient font-semibold">thirty countries</span>,
            on platforms spanning{" "}
            <span className="gold-gradient font-semibold">five decades of technology debt</span>.
            The case for Cognition is not weaker. It is{" "}
            <span className="text-[rgba(240,236,228,0.9)] font-semibold">exponentially stronger</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
