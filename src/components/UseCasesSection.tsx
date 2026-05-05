"use client";
import { useState } from "react";

const USE_CASES = [
  {
    id: "modernisation",
    label: "Legacy Modernisation",
    colour: "#e8c97a",
    icon: "◈",
    headline: "From COBOL to Cloud-Native in Weeks",
    subhead: "Not Years",
    scenario: "Stellantis's Global Vehicle Ordering system, spanning 150+ countries and millions of vehicle order transactions, carries significant legacy code. Manual modernisation of these estates takes years of coordinated effort and carries enormous migration risk.",
    howItWorks: [
      {
        step: "01",
        title: "Playbook Definition",
        detail: "Enterprise architects define the modernisation pattern once: migration rules, target architecture, testing contracts. This becomes Devin's operating instruction set.",
      },
      {
        step: "02",
        title: "Fleet Execution",
        detail: "A fleet of autonomous Devin agents executes the playbook across every affected repository in parallel: COBOL analysis, code transformation, unit test generation, PR creation.",
      },
      {
        step: "03",
        title: "Review & Gate",
        detail: "Devin PR Review provides structured first-pass review of every generated PR. Human engineers review the exceptions, not the volumes.",
      },
      {
        step: "04",
        title: "Continuous Progress",
        detail: "Devin works continuously. No sprint cadence. No context switching. No escalation path for the mundane. Engineering leaders see a programme burn-down, not a capacity negotiation.",
      },
    ],
    precedent: "Mercedes-Benz: 200,000 lines of COBOL analysed. Estimated 8 months of human effort completed in 8 days.",
  },
  {
    id: "cloud-migration",
    label: "Cloud Migration",
    colour: "#9db8e0",
    icon: "◎",
    headline: "Multi-Brand Cloud Migration",
    subhead: "Without the War Room",
    scenario: "Stellantis's Dare Forward 2030 strategy demands cloud-based infrastructure across all engineering, design and manufacturing systems. Migrating a global estate of brand-specific infrastructure, each with its own toolchain, vendor contracts and operational patterns, is a programme that typically consumes years of platform engineering capacity.",
    howItWorks: [
      {
        step: "01",
        title: "Infrastructure Discovery",
        detail: "Devin CLI ingests existing infrastructure definitions, identifies migration candidates, and generates a structured dependency map across brands and environments simultaneously.",
      },
      {
        step: "02",
        title: "Terraform & IaC Generation",
        detail: "From the discovery map, Devin generates Terraform, Bicep or CDK definitions for target-state cloud architecture, validated against Stellantis's cloud governance policies.",
      },
      {
        step: "03",
        title: "Environment Provisioning",
        detail: "Devin CLI provisions parallel non-production environments per brand, enabling safe validation before any production traffic is touched.",
      },
      {
        step: "04",
        title: "Cutover Runbooks",
        detail: "Devin generates and executes cutover runbooks, with Devin PR Review validating every configuration change against compliance requirements before it lands.",
      },
    ],
    precedent: "Banks have used Devin to migrate hundreds of thousands of proprietary ETL files, completing each file 10x faster than human engineers.",
  },
  {
    id: "cve",
    label: "CVE Remediation",
    colour: "#b07ecb",
    icon: "⬡",
    headline: "Security as a Background Programme",
    subhead: "Not a Sprint Tax",
    scenario: "Across 14 brands and a global software estate, CVEs accumulate at a rate that no sprint-based remediation process can sustainably address. Security teams flag vulnerabilities; engineering backlogs queue them behind feature delivery. The debt compounds silently until it becomes a compliance or safety incident.",
    howItWorks: [
      {
        step: "01",
        title: "SAST Integration",
        detail: "Devin connects to SonarQube, Veracode, Snyk or equivalent, receiving a live feed of flagged vulnerabilities, prioritised by severity and exploitability.",
      },
      {
        step: "02",
        title: "Autonomous Remediation",
        detail: "For each flagged CVE, Devin autonomously patches the vulnerable code, adds regression tests, and raises a PR without touching the human sprint backlog.",
      },
      {
        step: "03",
        title: "Review & Compliance Gate",
        detail: "Devin PR Review provides security-focused code review. Human security architects review the edge cases, not the routine dependency upgrades.",
      },
      {
        step: "04",
        title: "Continuous Posture",
        detail: "CVE remediation becomes a perpetual background programme. The security posture improves continuously, decoupled from delivery velocity and unaffected by programme pressure.",
      },
    ],
    precedent: "One large enterprise saved 5–10% of total developer time by using Devin for security fixes. Average resolution time dropped from 30 minutes per CVE to under 2 minutes.",
  },
  {
    id: "sre",
    label: "SRE Response",
    colour: "#7ecba5",
    icon: "◆",
    headline: "Autonomous First Response",
    subhead: "With Human Escalation",
    scenario: "With 34 million connected vehicles, vehicle data platforms, dealer networks and OTA delivery infrastructure, SRE response at Stellantis is a 24/7 obligation. Runbook execution, incident triage and root cause analysis at scale requires more than on-call rotations. The first-response work is both critical and largely automatable.",
    howItWorks: [
      {
        step: "01",
        title: "Alert Ingestion",
        detail: "Devin CLI receives PagerDuty, Prometheus or OpsGenie alerts, instantly beginning autonomous triage without waiting for an on-call engineer to be woken.",
      },
      {
        step: "02",
        title: "Playbook Execution",
        detail: "SRE runbooks stored as Devin Knowledge execute automatically: log aggregation, metrics correlation, recent deployment identification, known-issue pattern matching.",
      },
      {
        step: "03",
        title: "Root Cause Summary",
        detail: "Within minutes, Devin produces a structured incident summary: probable root cause, blast radius, affected services, and recommended remediation steps. It escalates to humans with context, not noise.",
      },
      {
        step: "04",
        title: "Automated Remediation",
        detail: "For known incident patterns, Devin executes remediation directly: service restarts, rollbacks, configuration adjustments. Full audit trail and human approval gates for sensitive actions.",
      },
    ],
    precedent: "Litera gave every engineering manager a team of Devins acting as QE testers, SREs and DevOps specialists. Regression cycles accelerated dramatically.",
  },
  {
    id: "vibe-to-deploy",
    label: "Safe Feature Development",
    colour: "#c9a84c",
    icon: "✦",
    headline: "From Vibe Coding",
    subhead: "to Safe Production Deployment",
    scenario: "The greatest risk of AI-assisted development is not that it produces bad code. It is that fast code generation outpaces quality control, testing, and deployment governance. Stellantis needs a pipeline that captures the velocity of AI development while maintaining the safety guarantees required for vehicle software, financial systems, and customer-facing platforms.",
    howItWorks: [
      {
        step: "01",
        title: "Windsurf: Intent to Branch",
        detail: "Engineers describe desired functionality in natural language. Windsurf, with full Stellantis codebase context, generates a feature branch with working code following existing architectural patterns. Fast, creative, contextual.",
      },
      {
        step: "02",
        title: "Devin Session: Branch to Tested PR",
        detail: "The branch is handed to a Devin session with a playbook defining testing requirements, coverage standards, and integration contract expectations. Devin writes tests, resolves failures, and submits a PR. It deploys and validates in an isolated environment before it ever touches shared infrastructure.",
      },
      {
        step: "03",
        title: "Devin PR Review: Quality Gate",
        detail: "The PR passes through Devin Review, which evaluates against Stellantis's coding standards, safety requirements, and security policies. Structured findings surface real issues; routine approvals don't queue in human inboxes.",
      },
      {
        step: "04",
        title: "Human Approval to Production",
        detail: "Humans approve the structured, reviewed, tested PR, exercising engineering judgement on the outcome rather than being dragged into the execution. The feature reaches production fast, safely, and with a complete audit trail.",
      },
    ],
    precedent: "Cognition's own web application: approximately one-third of all commits pushed by Devin, with human engineers reviewing and merging. Quality maintained while throughput multiplied.",
  },
];

export default function UseCasesSection() {
  const [active, setActive] = useState("modernisation");
  const uc = USE_CASES.find((u) => u.id === active)!;

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 overflow-hidden" id="use-cases">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1577057802138-c8b0286f2871?w=1800&q=80&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a2d6b 0%, rgba(6,9,15,0.93) 30%, rgba(6,9,15,0.93) 70%, #1a2d6b 100%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.04)] mb-6">
            <span className="text-xs tracking-[0.2em] text-[#c9a84c] uppercase font-medium">Use Cases</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-gradient">Thought-Provoking</span>
            <br />
            <span className="text-[rgba(240,236,228,0.9)]">Engineering Scenarios</span>
          </h2>
          <p className="text-[rgba(240,236,228,0.5)] max-w-2xl mx-auto">
            What does Cognition actually look like inside Stellantis programmes?
            Five scenarios, each grounded in real automotive engineering challenges.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {USE_CASES.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setActive(u.id)}
              className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer"
              style={
                active === u.id
                  ? { background: u.colour, color: "#1a2d6b" }
                  : { border: "1px solid rgba(240,236,228,0.12)", color: "rgba(240,236,228,0.45)" }
              }
            >
              {u.label}
            </button>
          ))}
        </div>

        <div className="luxury-card rounded-3xl overflow-hidden">
          <div className="p-6 md:p-12" style={{ borderBottom: `1px solid ${uc.colour}20` }}>
            <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6 mb-6">
              <div
                className="text-3xl flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl"
                style={{ background: `${uc.colour}15`, border: `1px solid ${uc.colour}30`, color: uc.colour }}
              >
                {uc.icon}
              </div>
              <div>
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: uc.colour }}>
                  {uc.label}
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-[rgba(240,236,228,0.9)] leading-tight">
                  {uc.headline}
                  <br />
                  <span style={{ color: uc.colour }}>{uc.subhead}</span>
                </h3>
              </div>
            </div>
            <p className="text-[rgba(240,236,228,0.6)] leading-relaxed max-w-3xl">{uc.scenario}</p>
          </div>

          <div className="p-6 md:p-12">
            <div className="text-xs tracking-widest text-[rgba(240,236,228,0.3)] uppercase mb-8">How It Works</div>
            <div className="grid md:grid-cols-2 gap-6">
              {uc.howItWorks.map((step) => (
                <div key={step.step} className="flex gap-5">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{
                      background: `${uc.colour}12`,
                      border: `1px solid ${uc.colour}25`,
                      color: uc.colour,
                    }}
                  >
                    {step.step}
                  </div>
                  <div>
                    <div className="font-semibold text-[rgba(240,236,228,0.85)] mb-1.5">{step.title}</div>
                    <p className="text-sm text-[rgba(240,236,228,0.5)] leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-8 p-5 rounded-xl"
              style={{
                background: `${uc.colour}08`,
                border: `1px solid ${uc.colour}20`,
              }}
            >
              <div className="text-xs tracking-widest uppercase mb-2" style={{ color: `${uc.colour}90` }}>
                Real-World Precedent
              </div>
              <p className="text-sm text-[rgba(240,236,228,0.6)] italic">{uc.precedent}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
