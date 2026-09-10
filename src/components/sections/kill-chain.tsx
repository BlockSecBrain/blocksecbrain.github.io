"use client";

import * as React from "react";
import {
  Search,
  DoorOpen,
  Terminal,
  Anchor,
  ArrowUpCircle,
  Network,
  Upload,
  type LucideIcon,
} from "lucide-react";

/**
 * MITRE ATT&CK kill-chain walk.
 *
 * Tactic IDs (TA....) and technique IDs (T....) below are real ATT&CK
 * identifiers - do not invent new ones. If you add a stage, take the ID from
 * attack.mitre.org rather than guessing, because a wrong ID is the kind of
 * detail this audience checks.
 *
 * The walk is illustrative of how an engagement is structured, not a claim
 * about any specific client engagement.
 */
interface Stage {
  tactic: string;
  tacticId: string;
  technique: string;
  techniqueId: string;
  icon: LucideIcon;
  /** What we actually do at this stage during an assessment. */
  note: string;
}

const STAGES: Stage[] = [
  {
    tactic: "Reconnaissance",
    tacticId: "TA0043",
    technique: "Active Scanning",
    techniqueId: "T1595",
    icon: Search,
    note: "Map the real attack surface - DNS, certificates, exposed services, forgotten assets.",
  },
  {
    tactic: "Initial Access",
    tacticId: "TA0001",
    technique: "Exploit Public-Facing Application",
    techniqueId: "T1190",
    icon: DoorOpen,
    note: "Establish a first foothold through an internet-reachable weakness.",
  },
  {
    tactic: "Execution",
    tacticId: "TA0002",
    technique: "Command and Scripting Interpreter",
    techniqueId: "T1059",
    icon: Terminal,
    note: "Prove the foothold is real by running controlled code on the target.",
  },
  {
    tactic: "Persistence",
    tacticId: "TA0003",
    technique: "Valid Accounts",
    techniqueId: "T1078",
    icon: Anchor,
    note: "Test whether access survives a reboot, a rotation, or a patch cycle.",
  },
  {
    tactic: "Privilege Escalation",
    tacticId: "TA0004",
    technique: "Abuse Elevation Control Mechanism",
    techniqueId: "T1548",
    icon: ArrowUpCircle,
    note: "Climb from the account we landed on toward administrative control.",
  },
  {
    tactic: "Lateral Movement",
    tacticId: "TA0008",
    technique: "Remote Services",
    techniqueId: "T1021",
    icon: Network,
    note: "Cross segmentation boundaries the network diagram says should hold.",
  },
  {
    tactic: "Exfiltration",
    tacticId: "TA0010",
    technique: "Exfiltration Over C2 Channel",
    techniqueId: "T1041",
    icon: Upload,
    note: "Demonstrate the business impact - what could actually leave, and unseen by what.",
  },
];

const STEP_MS = 1500;
const HOLD_MS = 2600;

export function KillChain() {
  // -1 means "not started yet"; STAGES.length means "complete, holding".
  const [active, setActive] = React.useState(-1);
  const [reduced, setReduced] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  // Respect the OS reduced-motion setting: render the completed chain, no walk.
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Only animate while the chain is actually on screen.
  React.useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (reduced || !inView) return;

    const done = active >= STAGES.length;
    const timer = window.setTimeout(
      () => setActive((current) => (current >= STAGES.length ? 0 : current + 1)),
      done ? HOLD_MS : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [active, reduced, inView]);

  const complete = reduced || active >= STAGES.length;
  const activeStage = !complete && active >= 0 ? STAGES[active] : null;

  return (
    <div ref={rootRef}>
      <ol className="flex flex-col lg:flex-row lg:items-start">
        {STAGES.map((stage, index) => {
          const reached = complete || index <= active;
          const isActive = !complete && index === active;
          const Icon = stage.icon;

          return (
            <React.Fragment key={stage.tacticId}>
              {index > 0 && (
                <li
                  aria-hidden
                  className="ml-[1.4rem] h-6 w-px shrink-0 overflow-hidden bg-border lg:ml-0 lg:mt-[1.4rem] lg:h-px lg:w-auto lg:flex-1"
                >
                  {/* Fill grows along the connector as the walk advances. */}
                  <span
                    className={`block bg-primary transition-all duration-500 ease-out ${
                      reached ? "h-full w-full" : "h-0 w-full lg:h-full lg:w-0"
                    }`}
                  />
                </li>
              )}

              <li className="flex shrink-0 items-center gap-3 lg:w-[8.5rem] lg:flex-col lg:items-center lg:gap-2 lg:text-center">
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${
                    isActive
                      ? "border-primary/60 bg-primary/15 text-primary cyber-glow scale-110"
                      : reached
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border/60 bg-card/50 text-muted-foreground"
                  }`}
                >
                  <Icon className="size-5" />
                </span>

                <span className="lg:mt-1">
                  <span
                    className={`block text-sm font-semibold transition-colors duration-500 ${
                      reached ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {stage.tactic}
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {stage.tacticId}
                  </span>
                </span>
              </li>
            </React.Fragment>
          );
        })}
      </ol>

      {/* Caption. Fixed min-height so the advancing walk never shifts layout. */}
      <div className="mt-8 flex min-h-[5.5rem] items-center justify-center rounded-xl border border-border/60 bg-card/40 px-5 py-4">
        {activeStage ? (
          <p className="text-center text-sm text-muted-foreground">
            <span className="font-mono text-xs text-primary">
              {activeStage.techniqueId}
            </span>{" "}
            <span className="font-semibold text-foreground">
              {activeStage.technique}
            </span>
            <span className="mt-1 block">{activeStage.note}</span>
          </p>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              Structured against MITRE ATT&amp;CK.
            </span>{" "}
            <span className="mt-1 block">
              Every engagement is mapped to published tactics and techniques, so
              coverage is a decision we can show you - not a judgement call you
              have to take on trust.
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
