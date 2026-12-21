import Link from "next/link";

/**
 * Hero diagram: the assessment portfolio as a layered stack, from the
 * application layer down to silicon, with the product lifecycle alongside.
 * Every label links to the matching service page. Replaces the terminal-style
 * service directory.
 */
const LAYERS: { layer: string; items: { label: string; href: string }[] }[] = [
  {
    layer: "Applications & APIs",
    items: [
      { label: "Web", href: "/web-application-security" },
      { label: "API", href: "/api-security-assessment" },
      { label: "Mobile", href: "/mobile-application-security" },
    ],
  },
  {
    layer: "Cloud & infrastructure",
    items: [
      { label: "Cloud", href: "/cloud-security" },
      { label: "Network", href: "/firewall-infrastructure-security" },
      { label: "Red team", href: "/red-team-assessment" },
    ],
  },
  {
    layer: "Devices & industrial systems",
    items: [
      { label: "IoT", href: "/iot-ot-security" },
      { label: "OT / ICS", href: "/ot-industrial-cybersecurity" },
    ],
  },
  {
    layer: "Firmware & hardware",
    items: [
      { label: "Firmware", href: "/firmware-security-assessment" },
      { label: "Hardware", href: "/hardware-security-assessment" },
    ],
  },
];

const LIFECYCLE = [
  { label: "CRA readiness", href: "/cyber-resilience-act-readiness" },
  { label: "IEC 62443", href: "/iec-62443-security-assessment" },
  { label: "Secure development", href: "/secure-product-development" },
  { label: "Architecture review", href: "/security-architecture-review" },
];

export function CoverageMap() {
  return (
    <nav aria-label="Assessment coverage" className="border border-line-1 bg-bg-1">
      <div className="flex items-center justify-between border-b border-line-1 px-5 py-3.5">
        <p className="text-sm font-semibold text-fg-0">Assessment coverage</p>
        <p className="text-xs text-fg-2">Application layer to silicon</p>
      </div>
      <div className="grid grid-cols-[1fr_auto]">
        <ol>
          {LAYERS.map((l, i) => (
            <li key={l.layer} className="border-b border-line-1 px-5 py-4 last:border-b-0">
              <p className="flex items-center gap-3 text-xs font-medium text-fg-2">
                <span className="font-mono text-brand-hi">L{i + 1}</span>
                {l.layer}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {l.items.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      className="inline-flex min-h-9 items-center border border-line-1 bg-bg-0 px-3 text-sm font-medium text-fg-0 no-underline transition-colors hover:border-brand hover:text-brand-hi"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="hidden w-40 border-l border-line-1 px-4 py-4 sm:block">
          <p className="text-xs font-medium text-fg-2">Product lifecycle</p>
          <ul className="mt-2.5 space-y-2">
            {LIFECYCLE.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="block text-sm font-medium text-fg-1 no-underline hover:text-brand-hi">
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
