"use client";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  tagline: string;
  label: string;
  colour: string;
  roleDetail: string;
  capabilities: string[];
  stellantis: string;
};

const PRODUCTS: Product[] = [
  {
    id: "windsurf",
    name: "Windsurf",
    tagline: "Agentic IDE",
    label: "The Development Environment",
    colour: "#c9a84c",
    roleDetail: "The environment where engineering intent becomes executable code. Safely, collaboratively, and with full context of the Stellantis codebase.",
    capabilities: [
      "AI-assisted development for cloud-native applications, microservices, and mobile platforms",
      "Full codebase understanding: agents that know your architecture, not just your cursor",
      "Feature development from natural-language intent to tested, branch-ready code",
      "The starting point for the vibe coding to safe deployment pipeline",
      "Enterprise controls: SSO, audit trails, policy enforcement",
    ],
    stellantis: "STLA Brain microservices, cloud-native vehicle data platforms, web portals and dealer tools across 14 brands. All built faster with consistent quality.",
  },
  {
    id: "devin",
    name: "Devin",
    tagline: "Autonomous Agent",
    label: "The Async Engineering Resource",
    colour: "#e8c97a",
    roleDetail: "A fully autonomous cloud-based engineering agent that executes long-horizon tasks asynchronously. The virtual engineer that never sleeps, never context-switches, never loses institutional memory.",
    capabilities: [
      "Parallelised execution: run dozens of tasks simultaneously across separate environments",
      "Legacy modernisation: COBOL, .NET Framework, Angular to React, Java upgrades",
      "Security vulnerability resolution from SonarQube, Veracode and SAST pipelines",
      "Test generation at scale: fleet of Devins across hundreds of repos simultaneously",
      "Brownfield feature development: extending existing systems with new API endpoints and services",
    ],
    stellantis: "Modernising the Global Vehicle Ordering estate. Migrating SAP and ERP integrations. Remediating CVEs across a sprawling multi-brand codebase without burning sprint capacity.",
  },
  {
    id: "devin-cli",
    name: "Devin CLI",
    tagline: "Terminal Power",
    label: "The Heavy-Lift Engine",
    colour: "#9db8e0",
    roleDetail: "For the most demanding, complex engineering tasks. The kind that require deep infrastructure access, multi-repo orchestration, and sustained autonomous execution.",
    capabilities: [
      "Direct terminal execution for complex infrastructure and DevOps workflows",
      "Multi-repo orchestration: cross-repository refactoring and dependency updates at scale",
      "Cloud migration pipelines: automated lift-and-shift with validation",
      "SRE incident response: automated triage, root cause analysis, and remediation playbooks",
      "CI/CD pipeline creation, optimisation, and monitoring integration",
    ],
    stellantis: "Running cloud migration programmes for STLA SmartCockpit infrastructure. Executing cross-brand dependency upgrades. Automating SRE runbooks during production incidents.",
  },
  {
    id: "devin-review",
    name: "Devin PR Review",
    tagline: "Code Intelligence",
    label: "The Quality Gate",
    colour: "#7ecba5",
    roleDetail: "Turns large, complex pull requests into structured, prioritised reviews. Closes the gap between code velocity and code quality without adding reviewer headcount.",
    capabilities: [
      "Full-service PR review platform: not just comments, but structured analysis",
      "Catches security, logic, performance and standards violations on first pass",
      "Scales as PR volume grows: ideal when Devin sessions generate high commit volume",
      "Acts as the quality gate between Windsurf feature development and production deployment",
      "Institutional knowledge integration: reviews against your standards, not generic rules",
    ],
    stellantis: "As Cognition generates higher engineering throughput, PR Review ensures quality does not become the bottleneck. Critical for vehicle software where safety and compliance are non-negotiable.",
  },
];

function ProductIcon({ id, colour }: { id: string; colour: string }) {
  if (id === "windsurf") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 4L36 20L20 36L4 20L20 4Z" stroke={colour} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M20 4L20 36" stroke={colour} strokeWidth="1" strokeOpacity="0.4" />
        <path d="M4 20L36 20" stroke={colour} strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="20" cy="20" r="4" fill={colour} fillOpacity="0.3" stroke={colour} strokeWidth="1" />
      </svg>
    );
  }
  if (id === "devin") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="6" y="6" width="28" height="28" rx="6" stroke={colour} strokeWidth="1.5" />
        <circle cx="20" cy="17" r="5" stroke={colour} strokeWidth="1.5" />
        <path d="M10 34c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke={colour} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "devin-cli") {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="4" y="8" width="32" height="24" rx="4" stroke={colour} strokeWidth="1.5" />
        <path d="M10 20l4-4-4-4" stroke={colour} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 24h12" stroke={colour} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
      <circle cx="14" cy="12" r="4" stroke={colour} strokeWidth="1.5" />
      <circle cx="14" cy="28" r="4" stroke={colour} strokeWidth="1.5" />
      <circle cx="28" cy="20" r="4" stroke={colour} strokeWidth="1.5" />
      <path d="M14 16v8" stroke={colour} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17.5 13.5L24.5 17.5" stroke={colour} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17.5 26.5L24.5 22.5" stroke={colour} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ProductSuite() {
  const [active, setActive] = useState("windsurf");
  const product = PRODUCTS.find((p) => p.id === active)!;

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="product-suite">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1570477885407-9612a648f2d5?w=1800&q=80&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a2d6b 0%, rgba(6,9,15,0.92) 40%, rgba(6,9,15,0.92) 60%, #1a2d6b 100%)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
            <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">Product Suite</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[rgba(240,236,228,0.9)]">Four Tools.</span>
            <br />
            <span className="gold-gradient">One Engineering Platform.</span>
          </h2>
          <p className="text-[rgba(240,236,228,0.5)] max-w-2xl mx-auto">
            Each component of the Cognition suite plays a distinct strategic role. Together they
            form a complete, closed-loop engineering capability from intent to deployment.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              className="px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer"
              style={
                active === p.id
                  ? { background: p.colour, color: "#1a2d6b" }
                  : { border: "1px solid rgba(240,236,228,0.15)", color: "rgba(240,236,228,0.55)" }
              }
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="luxury-card rounded-3xl p-6 md:p-12">
          <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6 mb-8">
            <div className="p-3 rounded-2xl flex-shrink-0" style={{ background: `${product.colour}18`, border: `1px solid ${product.colour}35` }}>
              <ProductIcon id={product.id} colour={product.colour} />
            </div>
            <div>
              <div className="text-xs tracking-widest uppercase mb-1" style={{ color: product.colour }}>
                {product.tagline}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[rgba(240,236,228,0.9)]">{product.name}</h3>
              <p className="text-sm text-[rgba(240,236,228,0.4)] mt-0.5">{product.label}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="text-xs tracking-widest uppercase text-[rgba(240,236,228,0.3)] mb-3">Strategic Role</div>
              <p className="text-[rgba(240,236,228,0.75)] leading-relaxed mb-6">{product.roleDetail}</p>
              <div className="text-xs tracking-widest uppercase mb-3" style={{ color: product.colour }}>
                Stellantis Application
              </div>
              <p className="text-[rgba(240,236,228,0.55)] text-sm leading-relaxed italic border-l-2 pl-4" style={{ borderColor: `${product.colour}50` }}>
                {product.stellantis}
              </p>
            </div>
            <div>
              <div className="text-xs tracking-widest uppercase text-[rgba(240,236,228,0.3)] mb-3">Capabilities</div>
              <ul className="space-y-3">
                {product.capabilities.map((cap, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: product.colour }} />
                    <span className="text-sm text-[rgba(240,236,228,0.65)] leading-relaxed">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 luxury-card rounded-2xl p-6">
          <div className="text-xs tracking-widest text-[rgba(240,236,228,0.3)] uppercase mb-3">The Closed Loop</div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold" style={{ color: "#c9a84c" }}>Windsurf</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="text-[rgba(240,236,228,0.4)] text-xs">intent to branch</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="font-semibold" style={{ color: "#e8c97a" }}>Devin</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="text-[rgba(240,236,228,0.4)] text-xs">branch to tested PR</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="font-semibold" style={{ color: "#7ecba5" }}>Devin Review</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="text-[rgba(240,236,228,0.4)] text-xs">PR to merge</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="font-semibold" style={{ color: "#9db8e0" }}>Devin CLI</span>
            <span className="text-[rgba(240,236,228,0.25)]">›</span>
            <span className="text-[rgba(240,236,228,0.4)] text-xs">merge to production</span>
          </div>
        </div>
      </div>
    </section>
  );
}
