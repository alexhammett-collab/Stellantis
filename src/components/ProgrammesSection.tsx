"use client";

const PROGRAMMES = [
  {
    tag: "STLA Brain",
    title: "Software-Defined Vehicle Platform",
    challenge: "STLA Brain is Stellantis's next-generation connected vehicle OS, the digital backbone of every new model across all 14 brands. Building and maintaining microservices for 34 million connected cars by 2030 requires sustained, scalable engineering throughput that cannot rely on headcount alone.",
    cognitionAngle: "Windsurf accelerates cloud-native microservice development for vehicle data ingestion, OTA update pipelines, and connected services. Devin runs parallel feature development and brownfield extensions across the shared STLA codebase, across all brands simultaneously.",
    tools: ["Windsurf", "Devin", "Devin Review"],
    accent: "#c9a84c",
  },
  {
    tag: "Legacy Estate",
    title: "Multi-Decade Technology Modernisation",
    challenge: "Stellantis carries the combined technology debt of PSA Group, FCA, and fourteen independent brand engineering histories. COBOL-era ordering systems, EOL Java frameworks, proprietary ETL pipelines, and .NET Framework applications that predate the iPhone are all active, business-critical dependencies.",
    cognitionAngle: "A fleet of autonomous Devin agents can systematically work through the modernisation backlog: COBOL analysis, framework migrations, dependency upgrades, executing in parallel across hundreds of repositories without consuming human sprint capacity.",
    tools: ["Devin", "Devin CLI"],
    accent: "#e8c97a",
  },
  {
    tag: "Cloud Migration",
    title: "Global Infrastructure Transformation",
    challenge: "Stellantis's Dare Forward 2030 plan commits to cloud-based design, testing, and collaboration tooling, including the Virtual Engineering Workbench. Migrating a global, multi-brand infrastructure estate to cloud requires engineering throughput that dwarfs the capacity of any single team.",
    cognitionAngle: "Devin CLI orchestrates cloud migration pipelines: automated lift-and-shift with validation, Terraform generation, infrastructure-as-code transformation, and parallel environment provisioning across brand boundaries.",
    tools: ["Devin CLI", "Devin"],
    accent: "#9db8e0",
  },
  {
    tag: "Security & Compliance",
    title: "Enterprise CVE Remediation at Scale",
    challenge: "Across 14 brands and a global software estate, CVEs accumulate faster than human teams can resolve them, especially when those teams are prioritising feature delivery for launch programmes. Security debt becomes a compounding liability against regulatory, safety and insurance obligations.",
    cognitionAngle: "Devin continuously resolves vulnerabilities flagged by SAST tools, running as a background programme that never competes with feature delivery. Security fix throughput scales independently of headcount.",
    tools: ["Devin", "Devin Review"],
    accent: "#b07ecb",
  },
  {
    tag: "Platform Reliability",
    title: "SRE Response & Incident Automation",
    challenge: "With 34 million connected vehicles, vehicle data platforms, dealer networks and OTA delivery infrastructure, SRE response at Stellantis is a 24/7 obligation. Runbook execution, incident triage and root cause analysis at scale requires more than on-call rotations.",
    cognitionAngle: "Devin CLI executes SRE playbooks autonomously: incident triage, log analysis, root cause summary, and initial remediation steps. Devin becomes a tireless first-responder that escalates to humans with context, not noise.",
    tools: ["Devin CLI", "Devin"],
    accent: "#7ecba5",
  },
  {
    tag: "Quality Engineering",
    title: "Test Coverage Across the Platform",
    challenge: "Across a multi-brand, multi-platform codebase, test coverage is patchy and unevenly maintained: a consistent risk for safety-critical vehicle software. Manual test authoring at scale is one of the most expensive, lowest-value uses of senior engineering time.",
    cognitionAngle: "A fleet of Devins, operating from a shared testing playbook, can systematically lift test coverage across every repository. Human engineers define the logic contract, Devin writes the tests. Repeat at scale.",
    tools: ["Devin", "Devin Review"],
    accent: "#cb9e7e",
  },
];

export default function ProgrammesSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="programmes">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1753637508642-af8f825bc16e?w=1800&q=80&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a2d6b 0%, rgba(6,9,15,0.94) 20%, rgba(6,9,15,0.94) 80%, #1a2d6b 100%)" }} />
      <div className="absolute inset-0 grid-overlay opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
            <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">Strategic Programmes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[rgba(240,236,228,0.9)]">Where Cognition</span>
            <br />
            <span className="gold-gradient">Moves the Needle</span>
          </h2>
          <p className="text-[rgba(240,236,228,0.5)] max-w-2xl mx-auto">
            Six live Stellantis programme areas where deploying Cognition as a virtual engineering
            resource changes the calculus on delivery, cost and risk.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMMES.map((prog, i) => (
            <div
              key={i}
              className="luxury-card rounded-2xl p-7 flex flex-col hover:border-[rgba(201,168,76,0.3)] transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{
                    color: prog.accent,
                    background: `${prog.accent}15`,
                    border: `1px solid ${prog.accent}30`,
                  }}
                >
                  {prog.tag}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[rgba(240,236,228,0.9)] mb-3 leading-snug">
                {prog.title}
              </h3>

              <div className="mb-4">
                <div className="text-xs tracking-widest text-[rgba(240,236,228,0.25)] uppercase mb-2">The Challenge</div>
                <p className="text-xs text-[rgba(240,236,228,0.5)] leading-relaxed">{prog.challenge}</p>
              </div>

              <div className="flex-1">
                <div className="text-xs tracking-widest uppercase mb-2" style={{ color: `${prog.accent}80` }}>
                  Cognition's Role
                </div>
                <p className="text-xs text-[rgba(240,236,228,0.7)] leading-relaxed">{prog.cognitionAngle}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(240,236,228,0.05)] flex flex-wrap gap-1.5">
                {prog.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-2.5 py-1 rounded-full border"
                    style={{
                      color: `${prog.accent}cc`,
                      borderColor: `${prog.accent}25`,
                      background: `${prog.accent}08`,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
