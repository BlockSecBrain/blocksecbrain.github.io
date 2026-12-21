export const SITE = {
  name: "BlockSecBrain",
  tagline: "Independent cybersecurity specialists",
  email: "sales@blocksecbrain.com",
  responseTime: "Within 24 hours",
  copyright: `© ${new Date().getFullYear()} BlockSecBrain. Independent security validation.`,
  taglineLong:
    "We break things professionally - before attackers break your business.",
} as const;

/**
 * Registered business identity, exactly as recorded on the Udyam Registration
 * Certificate. Facts only - do not add claims the certificate does not support
 * (it establishes MSME/business registration, not approval or accreditation).
 */
export const BUSINESS = {
  registeredName: "BLOCKSECBRAIN SECURITY",
  brand: "BlockSecBrain",
  udyamNumber: "UDYAM-GJ-26-0009008",
  enterpriseType: "Micro Enterprise",
  majorActivity: "Services",
  nicPrimary: { code: "74904", label: "Security consulting" },
  nicAdditional: { code: "80100", label: "Private security activities" },
  /** Date the business started operating. */
  commencementDate: "14 May 2018",
  /** Date the enterprise was registered under Udyam - later than commencement. */
  registrationDate: "05 September 2023",
  officialEmail: "info@blocksecbrain.com",
  /**
   * Path to the Udyam Registration Certificate once it is added to /public.
   * Leave empty to hide the "View certificate" link everywhere.
   */
  certificateUrl: "",
} as const;

export const SOCIAL = {
  linkedin: "https://in.linkedin.com/company/blocksecbrain",
} as const;

export interface NavItem {
  label: string;
  href: string;
  desc?: string;
}
export interface NavGroup {
  label: string;
  /** Landing link for the group (shown as "View all"). */
  href?: string;
  items: NavItem[];
}

/**
 * Primary navigation (11-enterprise plan §3). Labels follow the owner's brief;
 * page titles themselves are unchanged. Case studies, research and articles are
 * held back until real content exists (owner decision D4).
 */
export const PRIMARY_NAV: NavGroup[] = [
  {
    label: "Services",
    href: "/#services",
    items: [
      { label: "Web Application Penetration Testing", href: "/web-application-security" },
      { label: "API Security Assessment", href: "/api-security-assessment" },
      { label: "Mobile Application Security", href: "/mobile-application-security" },
      { label: "Cloud Security Assessment", href: "/cloud-security" },
      { label: "Network and Infrastructure Security", href: "/firewall-infrastructure-security" },
      { label: "IoT Security Assessment", href: "/iot-ot-security" },
      { label: "OT and Industrial Cybersecurity", href: "/ot-industrial-cybersecurity" },
      { label: "Firmware Security Assessment", href: "/firmware-security-assessment" },
      { label: "Hardware Security Assessment", href: "/hardware-security-assessment" },
      { label: "Red Team Assessment", href: "/red-team-assessment" },
    ],
  },
  {
    label: "Product Security",
    items: [
      { label: "EU Cyber Resilience Act Readiness", href: "/cyber-resilience-act-readiness" },
      { label: "IEC 62443 Security Assessment", href: "/iec-62443-security-assessment" },
      { label: "Secure Product Development", href: "/secure-product-development" },
      { label: "Security Architecture Review", href: "/security-architecture-review" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    items: [
      { label: "SaaS and Technology", href: "/industries#saas-technology" },
      { label: "Industrial Automation", href: "/industries#industrial-automation" },
      { label: "IoT and Connected Products", href: "/industries#iot-connected-products" },
      { label: "Enterprise Organizations", href: "/industries#enterprise" },
      { label: "Automotive and Medical Devices", href: "/industries#automotive" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Security Tools", href: "/resources" },
      { label: "OSINT Console", href: "/osint-console" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Assessment Methodology", href: "/methodology" },
      { label: "Engagement Models", href: "/engagement-models" },
      { label: "What to Expect", href: "/what-to-expect" },
      { label: "Business Verification", href: "/business-verification" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const FOOTER_SERVICES = PRIMARY_NAV[0].items;
export const FOOTER_PRODUCT = PRIMARY_NAV[1].items;

export const FOOTER_COMPANY = [
  ...PRIMARY_NAV[4].items,
  { label: "Industries", href: "/industries" },
] as const;

export const FOOTER_RESOURCES = PRIMARY_NAV[3].items;

export const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
] as const;

export interface ToolGroup {
  category: string;
  tools: { name: string; desc: string }[];
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Web & API",
    tools: [
      { name: "Burp Suite Pro", desc: "Web/API interception, fuzzing, active scanning" },
      { name: "OWASP ZAP", desc: "Automated web app vulnerability scanning" },
      { name: "Nuclei", desc: "Template-based vulnerability detection" },
    ],
  },
  {
    category: "Firmware & Hardware",
    tools: [
      { name: "Ghidra", desc: "Reverse engineering & binary analysis" },
      { name: "IDA Pro", desc: "Disassembly & decompilation" },
      { name: "Binwalk", desc: "Firmware extraction & analysis" },
      { name: "JTAGulator", desc: "Hardware debug interface discovery" },
    ],
  },
  {
    category: "Mobile",
    tools: [
      { name: "Frida", desc: "Dynamic instrumentation of mobile apps" },
      { name: "MobSF", desc: "Mobile security framework scanning" },
    ],
  },
  {
    category: "IoT / OT",
    tools: [
      { name: "ModbusPal", desc: "Modbus protocol simulation & testing" },
      { name: "Wireshark", desc: "Protocol analysis across OT/IoT traffic" },
      { name: "Pacemaker", desc: "ICS protocol fuzzing" },
    ],
  },
  {
    category: "Cloud",
    tools: [
      { name: "ScoutSuite", desc: "Multi-cloud posture auditing" },
      { name: "Pacu", desc: "AWS exploitation framework" },
      { name: "CloudFox", desc: "Cloud attack-path discovery" },
    ],
  },
  {
    category: "General",
    tools: [
      { name: "Metasploit Pro", desc: "Exploitation & validation framework" },
      { name: "BloodHound", desc: "Identity attack-path mapping" },
      { name: "Nmap", desc: "Network discovery & security auditing" },
      { name: "Custom tooling", desc: "In-house scripts & AI-assisted discovery pipelines" },
    ],
  },
];

export interface IndustryCard {
  title: string;
  desc: string;
  icon: string;
}

export const INDUSTRIES: IndustryCard[] = [
  {
    title: "Automotive & Connected Devices",
    desc: "ECUs, telematics, and connected vehicle platforms",
    icon: "car",
  },
  {
    title: "Industrial Automation",
    desc: "PLCs, SCADA, and plant-floor networks",
    icon: "factory",
  },
  {
    title: "IoT Manufacturers",
    desc: "CRA product readiness, connected devices, gateways",
    icon: "cpu",
  },
  {
    title: "Medical Devices",
    desc: "Connected diagnostics, monitoring, and hospital systems",
    icon: "heart-pulse",
  },
  {
    title: "Cloud & SaaS",
    desc: "Multi-tenant platforms and customer-facing services",
    icon: "cloud",
  },
  {
    title: "Enterprise Security Teams",
    desc: "Internal validation, assurance, and audit support",
    icon: "building",
  },
];

export interface StatItem {
  value: string;
  label: string;
  sub: string;
}

/**
 * Statements of operating model - not measurements.
 * Each line describes something BlockSecBrain controls and a client can verify
 * during an engagement. Do not reintroduce percentages, "0%/100%/Zero", or an
 * SLA figure here: those read as guarantees the assessment cannot support.
 */
export const STATS: StatItem[] = [
  {
    value: "No product sales",
    label: "How we stay independent",
    sub: "No hardware, software, referral fees, or commissions",
  },
  {
    value: "Reproduced",
    label: "Before a finding is reported",
    sub: "Validated and evidenced, never raw scanner output",
  },
  {
    value: "Same day",
    label: "Critical finding escalation",
    sub: "Target response, on the path agreed in the rules of engagement",
  },
  {
    value: "End to end",
    label: "Who runs the engagement",
    sub: "The team that scopes the work performs and reports it",
  },
];

export interface CapabilityCard {
  title: string;
  desc: string;
}

export const CAPABILITIES: CapabilityCard[] = [
  {
    title: "AI-assisted vulnerability discovery",
    desc: "Active mapping and validation",
  },
  {
    title: "Firmware analysis workflow",
    desc: "Deep binary introspection",
  },
  {
    title: "Threat intelligence automation",
    desc: "Continuous context gathering",
  },
  {
    title: "Security assessment pipeline",
    desc: "Enterprise-ready delivery",
  },
  {
    title: "Attack surface visualisation",
    desc: "Executive-level clarity",
  },
  {
    title: "Regulatory evidence mapping",
    desc: "CRA, IEC 62443, ISO 27001",
  },
];
