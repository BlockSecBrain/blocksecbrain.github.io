import { NEW_SERVICES } from "./services-new";

export interface ServiceFocusArea {
  title: string;
  points: string[];
}

export interface ServiceMethodologyStep {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceCoverageGroup {
  category: string;
  items: string[];
}

export interface ServiceData {
  slug: string;
  index: string;
  tag: string;
  title: string;
  shortDesc: string;
  heroDesc: string;
  /** <=160 chars - used as the page meta description. */
  metaDesc: string;
  bullets: string[];
  focusAreas: string[];
  /**
   * Attacker questions the assessment sets out to answer. Phrased as
   * possibilities, not guarantees - we test these within the agreed scope,
   * we do not claim to test every scenario that could exist.
   */
  provePoints: string[];
  methodology: ServiceMethodologyStep[];
  coverage: ServiceCoverageGroup[];
  standards: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Menu group: core services or product security & compliance. */
  group?: "services" | "product";
  /**
   * Page layout. application = scope-led (web, API, mobile, cloud, network);
   * device = lab-led with the layered stack (IoT, OT, firmware, hardware);
   * programme = phase-led (red team, CRA, IEC 62443, SDL, architecture).
   */
  layout?: "application" | "device" | "programme";
  /** Short label for menus; defaults to title. */
  navLabel?: string;
  /** Business security challenges the service addresses (new pages only). */
  challenges?: { title: string; desc: string }[];
  /** Assessment scope rows (new pages only). */
  scope?: { area: string; detail: string }[];
  /** What the client provides before testing starts (new pages only). */
  prerequisites?: string[];
  /** Service-specific deliverables; the shared list is used when absent. */
  deliverables?: string[];
}


const CORE_SERVICES: ServiceData[] = [
  {
    slug: "ai-security",
    index: "S / 01",
    tag: "LLM RED TEAMING · AGENTIC SYSTEMS",
    title: "AI Security Assessment",
    shortDesc:
      "Adversarial security testing for LLMs, GenAI applications, agentic systems, and shadow AI. Aligned to OWASP Top 10 for LLM Applications, NIST AI RMF, and MITRE ATLAS.",
    heroDesc:
      "Adversarial security testing for LLMs, GenAI applications, agentic systems, and shadow AI. Aligned to OWASP Top 10 for LLM Applications, NIST AI RMF, and MITRE ATLAS.",
    metaDesc:
      "Adversarial testing for LLMs, GenAI apps, agentic systems and shadow AI. Aligned to OWASP LLM Top 10, NIST AI RMF and MITRE ATLAS.",
    bullets: [
      "OWASP LLM Top 10 + MITRE ATLAS mapping",
      "Guardrail hardening recommendations",
      "Shadow AI inventory & governance plan",
    ],
    focusAreas: [
      "Prompt injection & jailbreaking",
      "Agentic AI tool-call abuse & excessive agency",
      "Shadow AI discovery & governance",
      "AI supply chain & model integrity review",
    ],
    provePoints: [
      "Manipulate prompts to bypass the system prompt or safety controls?",
      "Extract sensitive data from context, retrieved documents, or training material?",
      "Poison retrieval sources so later answers are attacker-controlled?",
      "Abuse connected tools or function calls to act beyond the agent's intended scope?",
      "Escalate an agent's permissions or chain tool calls into a higher-impact action?",
    ],
    methodology: [
      {
        num: "01",
        title: "AI Asset Mapping",
        desc: "Inventory models, agents, prompts, and shadow AI in use.",
      },
      {
        num: "02",
        title: "Threat Modelling",
        desc: "Map abuse cases against OWASP LLM Top 10 and MITRE ATLAS.",
      },
      {
        num: "03",
        title: "Adversarial Testing",
        desc: "Prompt injection, jailbreaks, tool-call abuse, data exfiltration.",
      },
      {
        num: "04",
        title: "Guardrail Verification",
        desc: "Validate filters, system prompts, and agent permission boundaries.",
      },
      {
        num: "05",
        title: "Risk-Rated Report",
        desc: "Attack success rates, blast radius, and hardening priorities.",
      },
    ],
    coverage: [
      {
        category: "Models & Providers",
        items: ["OpenAI", "Anthropic", "Azure OpenAI", "Open-weight LLMs"],
      },
      {
        category: "Orchestration",
        items: ["LangChain", "LlamaIndex", "Agent frameworks", "RAG pipelines"],
      },
      {
        category: "Serving & Infra",
        items: ["Vector DBs", "Model APIs", "Inference endpoints"],
      },
      {
        category: "Guardrails",
        items: ["System prompts", "Content filters", "Tool-call scopes"],
      },
    ],
    standards: [
      "OWASP Top 10 for LLM Applications",
      "NIST AI Risk Management Framework",
      "ISO/IEC 42001:2023",
      "MITRE ATLAS",
      "ISO/IEC 27001:2022",
      "EU AI Act (Regulation 2024/1689)",
    ],
    faqs: [
      {
        q: "What's different about testing AI systems vs. a normal web app?",
        a: "Traditional web testing focuses on input validation and access control. AI systems introduce new attack surfaces: prompt manipulation, tool-call abuse, training-data leakage, and agent permission boundaries. We test these with adversarial techniques purpose-built for generative models, scoped to your deployment.",
      },
      {
        q: "Do you test agentic / tool-calling AI systems?",
        a: "Yes. We map the full tool-call surface, test for excessive agency, and validate that permission boundaries actually constrain what an agent can do - including chained tool use and indirect prompt injection through retrieved content.",
      },
      {
        q: "Can you find AI systems we didn't know were deployed?",
        a: "Yes. Our shadow AI discovery identifies unsanctioned models, endpoints, and integrations across your environment, then assesses the risk each one introduces.",
      },
    ],
    related: [
      "web-application-security",
      "mobile-application-security",
      "cloud-security",
    ],
  },
  {
    slug: "web-application-security",
    index: "S / 02",
    tag: "OWASP Top 10 · Business logic",
    title: "Web Application Security",
    shortDesc:
      "Enterprise web application penetration testing covering OWASP Top 10, API security, business logic abuse, and authentication flaws with manual exploitation and proof-of-concept evidence.",
    heroDesc:
      "Enterprise web application penetration testing covering OWASP Top 10, API security, business logic abuse, and authentication flaws with manual exploitation and proof-of-concept evidence.",
    metaDesc:
      "Web and API penetration testing across OWASP Top 10, business logic and authentication, with manual exploitation and evidenced findings.",
    bullets: [
      "Proof-driven findings with PoC evidence",
      "Risk-rated remediation roadmap",
      "False-positive reduced reporting",
    ],
    focusAreas: [
      "Authentication, access control & input handling",
      "Business logic & workflow abuse paths",
      "API security & trust boundary testing",
      "AI-assisted recon & exploit chaining",
    ],
    provePoints: [
      "Reach another tenant's or another user's data?",
      "Move from an unauthenticated position to an authenticated one?",
      "Escalate from a standard user to an administrative role?",
      "Abuse business logic to obtain value the workflow never intended to grant?",
      "Chain several low-severity weaknesses into a single high-impact path?",
    ],
    methodology: [
      {
        num: "01",
        title: "Information Gathering",
        desc: "Recon, tech stack fingerprinting, and attack surface mapping.",
      },
      {
        num: "02",
        title: "Vulnerability Identification",
        desc: "OWASP Top 10, API, and business-logic weakness discovery.",
      },
      {
        num: "03",
        title: "Exploitation & PoC Development",
        desc: "Manual exploitation and proof-of-concept development.",
      },
      {
        num: "04",
        title: "Report Writing",
        desc: "Risk-rated findings with reproducible evidence.",
      },
      {
        num: "05",
        title: "Verification Retest",
        desc: "Retest remediated findings and confirm closure.",
      },
    ],
    coverage: [
      {
        category: "Frameworks & Runtimes",
        items: ["React", "Next.js", "Node.js", "Java", ".NET", "PHP"],
      },
      {
        category: "APIs & Protocols",
        items: ["REST", "GraphQL", "gRPC", "WebSockets"],
      },
      {
        category: "Identity & Access",
        items: ["OAuth2", "OIDC", "SAML", "JWT"],
      },
      {
        category: "Data Layers",
        items: ["SQL", "NoSQL", "Caching layers"],
      },
    ],
    standards: [
      "OWASP Top 10 & ASVS",
      "OWASP API Security Top 10",
      "ISO/IEC 27001:2022",
      "NIST Cybersecurity Framework 2.0",
      "NIST SP 800-53 Rev. 5",
      "MITRE ATT&CK",
    ],
    faqs: [
      {
        q: "Do you test APIs as well as the front end?",
        a: "Yes. API testing is included by default in web engagements and confirmed at scoping - REST, GraphQL, gRPC, and WebSocket endpoints. We test authentication, authorisation, input validation, and business-logic flaws across the agreed API surface."
      },
      {
        q: "How do you handle business logic flaws automated scanners miss?",
        a: "Business-logic flaws require manual analysis. We model your workflows, identify abuse paths, and manually validate each one with proof-of-concept evidence - something no scanner can do reliably.",
      },
      {
        q: "Do you retest after we patch?",
        a: "Yes. Once your team has patched the reported findings, we re-test each remediated issue to confirm the fix holds. Retesting is a separate, discounted engagement rather than part of the original fee - the rate is agreed in writing during scoping, with no hidden charges. We don't impose a time limit on when you can request it, because patching timelines vary.",
      },
    ],
    related: ["api-security-assessment", "mobile-application-security", "cloud-security"],
    group: "services",
    layout: "application"
  },
  {
    slug: "mobile-application-security",
    index: "S / 03",
    tag: "Android · iOS · MASVS",
    title: "Mobile Application Security",
    shortDesc:
      "Android and iOS application penetration testing covering OWASP MASVS, insecure storage, runtime tampering, API trust boundaries, and platform hardening.",
    heroDesc:
      "Android and iOS application penetration testing covering OWASP MASVS, insecure storage, runtime tampering, API trust boundaries, and platform hardening.",
    metaDesc:
      "Android and iOS penetration testing across OWASP MASVS: insecure storage, runtime tampering, API trust boundaries and platform hardening.",
    bullets: [
      "OWASP MASVS-aligned findings",
      "Store-readiness hardening plan",
      "Reproducible PoCs per finding",
    ],
    focusAreas: [
      "Static, runtime, transport & data exposure checks",
      "Secure storage & secret/token review",
      "Root/jailbreak & runtime hook testing",
      "API & backend trust boundary validation",
    ],
    provePoints: [
      "Recover secrets, tokens, or keys from the package or device storage?",
      "Intercept or modify traffic despite the app's transport protections?",
      "Bypass root, jailbreak, or tamper detection at runtime?",
      "Reach backend functionality the app's own interface does not expose?",
      "Reuse credentials or session material extracted from one device elsewhere?",
    ],
    methodology: [
      {
        num: "01",
        title: "Package Review",
        desc: "Static analysis of the compiled app binary and configuration.",
      },
      {
        num: "02",
        title: "Authentication Review",
        desc: "Session handling, biometrics, and token storage.",
      },
      {
        num: "03",
        title: "API & Transport Testing",
        desc: "Backend trust boundaries and transport security.",
      },
      {
        num: "04",
        title: "Runtime Analysis",
        desc: "Dynamic instrumentation, root/jailbreak, and hook testing.",
      },
      {
        num: "05",
        title: "Verification Testing",
        desc: "Retest fixes on real devices.",
      },
    ],
    coverage: [
      {
        category: "Platforms",
        items: ["Android", "iOS"],
      },
      {
        category: "Frameworks",
        items: ["React Native", "Flutter", "Native Swift/Kotlin"],
      },
      {
        category: "Toolchain",
        items: ["Static & dynamic instrumentation", "Real-device testing"],
      },
      {
        category: "Backends & SDKs",
        items: ["Mobile backend APIs", "Push/analytics SDKs"],
      },
    ],
    standards: [
      "OWASP MASVS & MASTG",
      "OWASP API Security Top 10",
      "ISO/IEC 27001:2022",
      "NIST Cybersecurity Framework 2.0",
      "IEC 81001-5-1",
      "EU Cyber Resilience Act",
    ],
    faqs: [
      {
        q: "Do you test on real devices or just emulators?",
        a: "Both. We start on emulators for broad coverage, then validate critical findings on real devices - including different OS versions and hardware configurations - to ensure issues are reproducible in production conditions.",
      },
      {
        q: "Do you cover both Android and iOS in one engagement?",
        a: "Yes. A single engagement can cover both platforms. We test platform-specific issues (root/jailbreak detection, secure storage, runtime hooks) alongside shared concerns like API trust boundaries and transport security.",
      },
      {
        q: "What if our app uses React Native or Flutter?",
        a: "We test cross-platform frameworks regularly. The compiled binary still exposes native APIs and JavaScript/Dart bridge surfaces - both of which we test for insecure storage, runtime tampering, and code extraction.",
      },
    ],
    related: ["api-security-assessment", "web-application-security", "cloud-security"],
    group: "services",
    layout: "application"
  },
  {
    slug: "cloud-security",
    index: "S / 04",
    tag: "AWS · Azure · GCP · Kubernetes",
    title: "Cloud Security",
    shortDesc:
      "Cloud security assessment across AWS, Azure, GCP, and Kubernetes covering IAM privilege paths, workload hardening, network exposure, and CIS benchmark alignment.",
    heroDesc:
      "Cloud security assessment across AWS, Azure, GCP, and Kubernetes covering IAM privilege paths, workload hardening, network exposure, and CIS benchmark alignment.",
    metaDesc:
      "AWS, Azure, GCP and Kubernetes assessment covering IAM privilege paths, workload hardening, network exposure and CIS alignment.",
    bullets: [
      "Identity attack-path maps",
      "CSPM-aligned hardening plan",
      "Audit-ready control evidence",
    ],
    focusAreas: [
      "IAM role design & privilege pathway review",
      "Container & workload runtime hardening",
      "Network exposure & data path validation",
      "CIS benchmark & CSPM alignment",
    ],
    provePoints: [
      "Escalate privileges from a low-privilege identity toward account control?",
      "Reach secrets in key vaults, parameter stores, or environment configuration?",
      "Move laterally between accounts, subscriptions, projects, or environments?",
      "Abuse CI/CD pipelines or their credentials to influence what reaches production?",
      "Reach sensitive workloads or data stores from an internet-facing entry point?",
    ],
    methodology: [
      {
        num: "01",
        title: "Cloud Asset Mapping",
        desc: "Inventory accounts, workloads, and exposed services.",
      },
      {
        num: "02",
        title: "Identity & Access Review",
        desc: "IAM roles, privilege pathways, and trust relationships.",
      },
      {
        num: "03",
        title: "Platform Hardening Review",
        desc: "Workload, container, and configuration hardening.",
      },
      {
        num: "04",
        title: "Network & Data Path Validation",
        desc: "Exposure, segmentation, and data-flow testing.",
      },
      {
        num: "05",
        title: "Verification Testing",
        desc: "Retest fixes and confirm closure.",
      },
    ],
    coverage: [
      {
        category: "Providers",
        items: ["AWS", "Azure", "GCP"],
      },
      {
        category: "Orchestration",
        items: ["Kubernetes", "Docker", "Serverless"],
      },
      {
        category: "Identity",
        items: ["IAM roles", "SSO/Federation", "Service accounts"],
      },
      {
        category: "IaC & Data",
        items: ["Terraform", "CloudFormation", "Managed databases"],
      },
    ],
    standards: [
      "ISO/IEC 27001:2022",
      "NIST Cybersecurity Framework 2.0",
      "NIST SP 800-53 Rev. 5",
      "MITRE ATT&CK for Cloud",
      "IEC 62443-3-3",
      "OWASP API Security Top 10",
    ],
    faqs: [
      {
        q: "Which cloud providers do you cover?",
        a: "AWS, Azure, and GCP - including Kubernetes (self-managed and managed), serverless functions, and the full IAM, storage, and networking surface on each provider.",
      },
      {
        q: "Do you test IAM privilege escalation paths?",
        a: "Yes. We map identity attack paths across roles, policies, trust relationships, and service accounts - identifying privilege escalation chains that could let an attacker move from a low-privilege foothold to full account compromise.",
      },
      {
        q: "Can this align with our CSPM / benchmark tooling?",
        a: "Yes. Our findings map to CIS benchmarks and common CSPM controls, so you can feed them directly into your existing remediation workflows and evidence trail.",
      },
    ],
    related: ["security-architecture-review", "web-application-security", "firewall-infrastructure-security"],
    group: "services",
    layout: "application"
  },
  {
    slug: "firewall-infrastructure-security",
    index: "S / 05",
    tag: "Segmentation · Active Directory · Detection",
    title: "Firewall & Infrastructure Security",
    shortDesc:
      "Network perimeter and infrastructure penetration testing covering firewall rule review, segmentation validation, Active Directory attack paths, and detection coverage.",
    heroDesc:
      "Network perimeter and infrastructure penetration testing covering firewall rule review, segmentation validation, Active Directory attack paths, and detection coverage.",
    metaDesc:
      "Network and infrastructure testing: firewall rule review, segmentation validation, Active Directory attack paths and detection coverage.",
    bullets: [
      "Segmentation & firewall hardening plan",
      "AD attack-path & privilege gap analysis",
      "Detection coverage recommendations",
    ],
    focusAreas: [
      "Firewall ACL, NAT & policy order review",
      "Network architecture & segmentation validation",
      "Active Directory privilege & trust path testing",
      "Logging, monitoring & detection assessment",
    ],
    provePoints: [
      "Cross a segmentation boundary that is assumed to hold?",
      "Move from a standard domain account toward domain administrative control?",
      "Abuse trust relationships between domains, forests, or network zones?",
      "Reach management interfaces that should not be reachable from that position?",
      "Operate without the activity being detected by your existing monitoring?",
    ],
    methodology: [
      {
        num: "01",
        title: "Firewall Configuration Review",
        desc: "ACL, NAT, and policy order review.",
      },
      {
        num: "02",
        title: "Network Architecture & Segmentation",
        desc: "Validate zone boundaries actually hold.",
      },
      {
        num: "03",
        title: "Vulnerability Scanning & Penetration",
        desc: "Perimeter and internal infrastructure testing.",
      },
      {
        num: "04",
        title: "Access Control & Identity",
        desc: "Active Directory privilege and trust path testing.",
      },
      {
        num: "05",
        title: "Monitoring & Logging Review",
        desc: "Detection coverage and alerting validation.",
      },
    ],
    coverage: [
      {
        category: "Firewalls & Edge",
        items: ["Perimeter firewalls", "WAFs", "VPN gateways"],
      },
      {
        category: "Network Infrastructure",
        items: ["Switching", "Routing", "Segmentation zones"],
      },
      {
        category: "Identity Infrastructure",
        items: ["Active Directory", "LDAP", "RADIUS"],
      },
      {
        category: "Detection Stack",
        items: ["SIEM", "IDS/IPS", "Logging pipelines"],
      },
    ],
    standards: [
      "ISO/IEC 27001:2022",
      "IEC 62443-3-3 & 62443-2-1",
      "NIST Cybersecurity Framework 2.0",
      "NIST SP 800-53 Rev. 5",
      "MITRE ATT&CK Enterprise",
      "MITRE ATT&CK for ICS",
    ],
    faqs: [
      {
        q: "Do you test Active Directory attack paths?",
        a: "Yes. We map privilege escalation paths across AD - including Kerberos abuse, trust relationship exploitation, and ACL misconfigurations - to show how an attacker could move from a standard user to domain admin.",
      },
      {
        q: "Will this disrupt production network traffic?",
        a: "Testing is planned to avoid disruption. We agree timing windows in advance, avoid disruptive techniques on production segments without written approval, and work to the rules of engagement throughout. Any test carrying operational risk is identified during scoping and run only with your sign-off.",
      },
      {
        q: "Do you validate our detection coverage, not just find gaps?",
        a: "Yes. Beyond finding gaps, we assess whether your SIEM, IDS/IPS, and logging pipelines would actually detect the attack techniques we use - and provide recommendations to close detection blind spots.",
      },
    ],
    related: ["red-team-assessment", "cloud-security", "ot-industrial-cybersecurity"],
    group: "services",
    layout: "application"
  },
  {
    slug: "iot-ot-security",
    index: "S / 06",
    tag: "Firmware · IEC 62443 · CRA",
    title: "IoT / OT Security",
    shortDesc:
      "IoT and OT penetration testing covering firmware analysis, hardware interfaces, industrial protocols, and IEC 62443 alignment with operations-safe methodology. CRA product readiness.",
    heroDesc:
      "IoT and OT penetration testing covering firmware analysis, hardware interfaces, industrial protocols, and IEC 62443 alignment with operations-safe methodology. CRA product readiness.",
    metaDesc:
      "IoT and OT testing across firmware, hardware interfaces and industrial protocols, with IEC 62443 alignment and CRA product readiness.",
    bullets: [
      "IEC 62443 compliance evidence",
      "CRA product readiness validation",
      "Operations-safe, non-disruptive testing",
    ],
    focusAreas: [
      "Device & firmware security analysis",
      "Network & protocol analysis (Modbus, OPC-UA, MQTT)",
      "Data & access control review",
      "Industrial OT & safety-instrumented system testing",
    ],
    provePoints: [
      "Extract firmware and recover keys, credentials, or logic from it?",
      "Reach exposed debug interfaces such as JTAG, SWD, or UART?",
      "Bypass secure boot, signature verification, or anti-rollback controls?",
      "Manipulate the update mechanism to install attacker-supplied firmware?",
      "Pivot from a single device into the wider network or its cloud services?",
    ],
    methodology: [
      {
        num: "01",
        title: "Device & Firmware Testing",
        desc: "Boot chain, update paths, and binary analysis.",
      },
      {
        num: "02",
        title: "Network & Protocol Analysis",
        desc: "Modbus, OPC-UA, MQTT, and field-bus protocols.",
      },
      {
        num: "03",
        title: "Data & Access Control",
        desc: "Credential storage and access boundary review.",
      },
      {
        num: "04",
        title: "Industrial OT Security",
        desc: "Operations-safe testing of control and safety systems.",
      },
      {
        num: "05",
        title: "Risk & Compliance Advisory",
        desc: "IEC 62443 / CRA readiness evidence.",
      },
    ],
    coverage: [
      {
        category: "Silicon & Platforms",
        items: ["ARM", "MIPS", "RTOS", "Embedded Linux"],
      },
      {
        category: "Wireless Protocols",
        items: ["BLE", "Zigbee", "LoRaWAN", "Wi-Fi"],
      },
      {
        category: "Industrial Protocols",
        items: ["Modbus", "OPC-UA", "MQTT", "PROFINET"],
      },
      {
        category: "Hardware Toolchain",
        items: ["JTAG/SWD", "UART", "Logic analysis"],
      },
    ],
    standards: [
      "IEC 62443-4-1, 4-2 & 3-3",
      "OWASP IoT Top 10",
      "MITRE ATT&CK for ICS",
      "EU Cyber Resilience Act",
    ],
    faqs: [
      {
        q: "Is testing safe to run on live industrial systems?",
        a: "OT testing follows agreed operations-safe constraints. We coordinate with your control engineers, use read-only techniques on production systems, and confine any potentially disruptive test to staging or an agreed maintenance window. The specific constraints are set in the rules of engagement before testing begins.",
      },
      {
        q: "Do you test firmware as well as the network layer?",
        a: "Yes. We extract and analyse firmware - boot chain, update mechanisms, hardcoded credentials, and binary protections - alongside the network and protocol layer for full-stack coverage.",
      },
      {
        q: "Can this support CRA product certification?",
        a: "Yes. We map findings to CRA requirements, identify gaps before a notified body assessment, and produce the evidence you need for product readiness - though we do not issue conformity certificates ourselves.",
      },
    ],
    related: ["firmware-security-assessment", "hardware-security-assessment", "cyber-resilience-act-readiness"],
    group: "services",
    layout: "device"
  },
];

export const SERVICES: ServiceData[] = [...CORE_SERVICES, ...NEW_SERVICES];

/**
 * Services shown on the site. AI Security Assessment is temporarily withdrawn
 * (owner decision 2026-12-10); its record stays in SERVICES until the
 * /ai-security page is replaced, and the original is kept in a local backup.
 */
export const WITHDRAWN_SERVICES: readonly string[] = ["ai-security"];
export const ACTIVE_SERVICES: ServiceData[] = SERVICES.filter(
  (s) => !WITHDRAWN_SERVICES.includes(s.slug),
);

export function getService(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
