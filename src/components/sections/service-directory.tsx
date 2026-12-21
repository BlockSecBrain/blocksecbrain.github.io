import Link from "next/link";
import { ACTIVE_SERVICES } from "@/lib/services";

/**
 * Hero panel: the service catalogue rendered as `--help` output.
 *
 * Surfaces are driven off ACTIVE_SERVICES so this panel cannot list a service that
 * does not exist, or miss one that does. Only the short command name and the
 * one-line blurb live here - everything else comes from the service record.
 *
 * The depth flags map to the three real packages in PRICING_TIERS on the home
 * page (Standard / Hybrid / Offensive). Keep them in step if those are renamed.
 */
const COMMAND_NAMES: Record<string, string> = {
  "web-application-security": "web",
  "mobile-application-security": "mobile",
  "cloud-security": "cloud",
  "firewall-infrastructure-security": "infra",
  "iot-ot-security": "iot-ot",
};

const BLURBS: Record<string, string> = {
  "web-application-security": "OWASP Top 10, business logic",
  "mobile-application-security": "Android, iOS, MASVS",
  "cloud-security": "AWS, Azure, GCP, Kubernetes",
  "firewall-infrastructure-security": "Segmentation, AD, detection",
  "iot-ot-security": "Firmware, hardware, ICS/OT",
};

const DEPTH_MODELS = [
  { flag: "standard", desc: "Focused testing on a defined scope" },
  { flag: "hybrid", desc: "Automated breadth plus manual validation" },
  { flag: "offensive", desc: "Adversary simulation across the chain" },
];

export function ServiceDirectory() {
  return (
    <div className="rounded-[6px] border border-line-1 bg-bg-1">
      {/* Title bar */}
      <div className="flex items-center justify-between gap-2 border-b border-line-1 px-5 py-3 font-mono text-xs text-fg-2">
        <span>blocksecbrain - service directory</span>
        <span className="rounded-[4px] border border-line-1 px-1.5 py-0.5 uppercase tracking-wider">
          --help
        </span>
      </div>

      <div className="px-5 py-5 font-mono text-[13px] leading-relaxed">
        <p className="text-fg-0">
          <span className="text-brand">$</span> blocksecbrain{" "}
          <span className="text-fg-2">--help</span>
        </p>

        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-brand">Usage</p>
        <p className="mt-1 text-fg-2">
          blocksecbrain <span className="text-fg-0">&lt;surface&gt;</span>{" "}
          [--depth=<span className="text-fg-0">&lt;model&gt;</span>]
        </p>

        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-brand">Surfaces</p>
        <ul className="mt-1 border-t border-line-1">
          {ACTIVE_SERVICES.map((service) => (
            <li key={service.slug} className="border-b border-line-1">
              <Link
                href={`/${service.slug}`}
                className="group grid grid-cols-[5rem_1fr] items-baseline gap-2 py-2 no-underline"
              >
                <span className="text-fg-0 group-hover:text-brand">
                  {COMMAND_NAMES[service.slug] ?? service.slug}
                </span>
                <span className="text-fg-2 group-hover:text-fg-1">
                  {BLURBS[service.slug] ?? service.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs uppercase tracking-[0.14em] text-brand">Depth</p>
        <ul className="mt-1 border-t border-line-1">
          {DEPTH_MODELS.map((model) => (
            <li key={model.flag} className="border-b border-line-1">
              <Link
                href="/#pricing"
                className="group grid grid-cols-[5rem_1fr] items-baseline gap-2 py-2 no-underline"
              >
                <span className="text-fg-0 group-hover:text-brand">{model.flag}</span>
                <span className="text-fg-2 group-hover:text-fg-1">{model.desc}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="group mt-5 flex items-center gap-2 no-underline"
        >
          <span className="text-brand">$</span>
          <span className="text-fg-0">blocksecbrain scope</span>
          <span className="text-fg-2 group-hover:text-brand">- size an engagement &rarr;</span>
        </Link>
      </div>
    </div>
  );
}
