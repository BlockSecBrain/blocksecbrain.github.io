import {
  Target,
  Search,
  FileSearch,
  Crosshair,
  ShieldCheck,
  FileText,
  RefreshCw,
  Scale,
  UserCheck,
  Ban,
} from "lucide-react";

const FLOW_STEPS = [
  {
    icon: Target,
    title: "Scope",
    desc: "Targets, depth, and rules of engagement agreed in writing.",
  },
  {
    icon: Search,
    title: "Discover",
    desc: "Attack surface mapped across the agreed environment.",
  },
  {
    icon: FileSearch,
    title: "Analyse",
    desc: "Manual review of logic, controls, and trust boundaries.",
  },
  {
    icon: Crosshair,
    title: "Exploit",
    desc: "Controlled exploitation to prove real-world impact.",
  },
  {
    icon: ShieldCheck,
    title: "Validate",
    desc: "Independently reproduced and evidenced before it counts.",
  },
  {
    icon: FileText,
    title: "Report",
    desc: "Risk-rated findings with remediation guidance.",
  },
  {
    icon: RefreshCw,
    title: "Retest",
    desc: "Every fix re-tested to confirm the issue is closed.",
  },
];

const ASSURANCES = [
  {
    icon: UserCheck,
    title: "Independent review",
    desc: "Every submitted vulnerability is independently reviewed and validated by BlockSecBrain before it becomes a verified finding.",
  },
  {
    icon: Scale,
    title: "No incentive to inflate",
    desc: "Researchers are not compensated based on the number or severity of vulnerabilities they report.",
  },
  {
    icon: Ban,
    title: "Unproven issues are not billed",
    desc: "Scanner output, duplicates, theoretical issues, and anything we cannot reproduce never become billable findings.",
  },
];

export function ValidationFlow() {
  return (
    <div className="space-y-16">
      {/* Process flow */}
      <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {FLOW_STEPS.map((step, i) => (
          <li key={step.title} className="relative border-t border-line-1 pt-5">
            <span aria-hidden="true" className="absolute -top-px left-0 h-px w-8 bg-brand" />
            <div className="flex items-center gap-2">
              <step.icon aria-hidden="true" className="size-4 shrink-0 text-brand" />
              <span className="font-mono text-xs text-fg-2">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-4 font-semibold text-fg-0">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-fg-2">{step.desc}</p>
          </li>
        ))}
      </ol>

      {/* Validation assurances */}
      <div className="grid gap-px border border-line-1 bg-line-1 md:grid-cols-3">
        {ASSURANCES.map((item) => (
          <div key={item.title} className="bg-bg-1 p-7">
            <item.icon aria-hidden="true" className="size-5 text-brand" />
            <h3 className="mt-5 text-lg font-semibold text-fg-0">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-fg-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
