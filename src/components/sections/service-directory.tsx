import Link from "next/link";
import { SERVICES } from "@/lib/services";

/**
 * Hero panel: the service catalogue rendered as `--help` output.
 *
 * Surfaces are driven off SERVICES so this panel cannot list a service that
 * does not exist, or miss one that does. Only the short command name and the
 * one-line blurb live here - everything else comes from the service record.
 *
 * The depth flags map to the three real packages in PRICING_TIERS on the home
 * page (Standard / Hybrid / Offensive). Keep them in step if those are renamed.
 */
const COMMAND_NAMES: Record<string, string> = {
  "ai-security": "ai",
  "web-application-security": "web",
  "mobile-application-security": "mobile",
  "cloud-security": "cloud",
  "firewall-infrastructure-security": "infra",
  "iot-ot-security": "iot-ot",
};

const BLURBS: Record<string, string> = {
  "ai-security": "LLM red teaming, agentic systems",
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
    <div className="relative">
      {/* Ambient glow behind terminal */}
      <div className="glow-blue pointer-events-none absolute -inset-8 -z-10 blur-2xl" />

      <div className="relative rounded-2xl border border-primary/20 bg-card/60 p-1 backdrop-blur-xl cyber-glow">
        <div className="rounded-xl bg-[#070b14]/90 p-4">
          {/* Title bar */}
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 font-mono text-xs text-muted-foreground">
            <span>blocksecbrain - service directory</span>
            <span className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
              --help
            </span>
          </div>

          <div className="font-mono text-xs leading-relaxed">
            {/* Command */}
            <div>
              <span className="text-emerald-400">$</span>{" "}
              <span className="text-foreground">blocksecbrain</span>{" "}
              <span className="text-foreground/70">--help</span>
              <span className="animate-blink-cursor ml-1 inline-block text-primary">
                _
              </span>
            </div>

            {/* Usage */}
            <div className="mt-3">
              <p className="text-[10px] uppercase tracking-widest text-primary">
                Usage
              </p>
              <p className="mt-1 pl-3 text-muted-foreground">
                blocksecbrain{" "}
                <span className="text-foreground">&lt;surface&gt;</span>{" "}
                [--depth=<span className="text-foreground">&lt;model&gt;</span>]
              </p>
            </div>

            {/* Surfaces - each row links to its service page */}
            <div className="mt-3">
              <p className="text-[10px] uppercase tracking-widest text-primary">
                Surfaces
              </p>
              <ul className="mt-1">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}`}
                      className="group flex items-baseline gap-2 rounded px-3 py-[3px] transition-colors hover:bg-white/5"
                    >
                      <span className="w-[4.5rem] shrink-0 text-foreground transition-colors group-hover:text-primary">
                        {COMMAND_NAMES[service.slug] ?? service.slug}
                      </span>
                      <span className="text-muted-foreground transition-colors group-hover:text-foreground/90">
                        {BLURBS[service.slug] ?? service.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Depth models */}
            <div className="mt-3">
              <p className="text-[10px] uppercase tracking-widest text-primary">
                Depth
              </p>
              <ul className="mt-1">
                {DEPTH_MODELS.map((model) => (
                  <li key={model.flag}>
                    <Link
                      href="/#pricing"
                      className="group flex items-baseline gap-2 rounded px-3 py-[3px] transition-colors hover:bg-white/5"
                    >
                      <span className="w-[4.5rem] shrink-0 text-foreground transition-colors group-hover:text-primary">
                        {model.flag}
                      </span>
                      <span className="text-muted-foreground transition-colors group-hover:text-foreground/90">
                        {model.desc}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer command */}
            <div className="mt-3 border-t border-white/10 pt-2">
              <Link
                href="/#contact"
                className="group flex items-center gap-2 rounded px-1 py-0.5 transition-colors hover:bg-white/5"
              >
                <span className="text-emerald-400">$</span>
                <span className="text-foreground">blocksecbrain scope</span>
                <span className="text-muted-foreground transition-colors group-hover:text-primary">
                  - size an engagement &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
