/**
 * Engagement models (existing site text, unchanged). Shown on the homepage
 * (#pricing) and on /engagement-models.
 */
export const PRICING_TIERS = [
  {
    name: "Standard Security Testing",
    badge: "Enterprise grade",
    desc: "Full-cycle security testing with transparent pricing after a scope walkthrough. Suitable for well-defined applications and enterprise-grade systems.",
    features: [
      "Full test planning, execution, and reporting",
      "Covers OWASP Top 10 and SANS 25",
      "Custom business-logic flaw testing",
      "Transparent pricing after scope walkthrough",
      "Ideal for enterprise-grade systems",
    ],
    cta: "Request Scope",
    href: "/contact",
    popular: false,
  },
  {
    name: "Hybrid Security Testing",
    badge: "Best value",
    desc: "Outcome-based assessment. You pay for verified vulnerabilities - each one independently reviewed and reproduced by BlockSecBrain before it becomes a billable finding.",
    features: [
      "Pay per verified, reproduced finding",
      "Web, mobile, API, and infrastructure testing",
      "Source code and wildcard domain coverage",
      "Scalable to any budget or team size",
      "Post-remediation retest as a separate, discounted engagement",
    ],
    cta: "Start Hybrid Assessment",
    href: "/contact",
    popular: true,
  },
  {
    name: "Offensive Security Testing",
    badge: "Adversary simulation",
    desc: "Combines external attacker simulation with insider insights. Flexible post-assessment billing for mature applications needing deeper privilege and business-logic validation.",
    features: [
      "External attacker simulation",
      "Internal logic validation",
      "Deep privilege escalation testing",
      "Flexible post-assessment billing",
      "Ideal for mature, complex applications",
    ],
    cta: "Discuss Advanced Testing",
    href: "/contact",
    popular: false,
  },
];

/** Assessment pipeline (existing homepage text). */
export const PIPELINE_STEPS = [
  {
    num: "01",
    title: "Scoping & Recon",
    desc: "Define targets, depth, timing, safety constraints, and escalation paths before testing begins.",
  },
  {
    num: "02",
    title: "AI-Assisted Discovery",
    desc: "Accelerate recon, highlight likely abuse paths, and correlate signals across binaries, apps, telemetry, and docs.",
  },
  {
    num: "03",
    title: "Firmware & Hardware Analysis",
    desc: "Review extracted filesystems, boot logic, hardcoded material, binary protections, and hardware interfaces.",
  },
  {
    num: "04",
    title: "Threat Intelligence Correlation",
    desc: "Map issues to exploitability, known attacker patterns, supply-chain exposure, and business-specific blast radius.",
  },
  {
    num: "05",
    title: "Executive Security Reporting",
    desc: "Risk-rated remediation guidance, proof-of-concept evidence, and sections tailored for both technical and leadership teams.",
  },
];

/** Standard engagement deliverables (existing site text). */
export const DELIVERABLES = [
  "Technical Findings Report",
  "Executive Summary",
  "Remediation Tracker",
  "Attack Path Narrative",
  "Debrief Session",
  "Risk Rating Model",
];
