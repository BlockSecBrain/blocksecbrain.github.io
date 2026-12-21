import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { CtaBand, H3_CLASS, PageHero, Section, SectionHead } from "@/components/primitives/section";
import { KillChain } from "@/components/sections/kill-chain";
import { ValidationFlow } from "@/components/sections/validation-flow";
import { DELIVERABLES, PIPELINE_STEPS } from "@/lib/engagement";
import { CAPABILITIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Assessment Methodology",
  description:
    "How we run a security assessment: scoping, discovery, manual testing mapped to MITRE ATT&CK, independent validation of findings and risk-rated reporting.",
  alternates: { canonical: "/methodology" },
};

const PRINCIPLES = [
  {
    title: "Scope and rules agreed first",
    desc: "Targets, depth, timing, safety constraints and escalation paths are agreed in writing before testing begins.",
  },
  {
    title: "Manual testing leads",
    desc: "Tools speed up discovery, but findings come from manual analysis of how your systems actually behave.",
  },
  {
    title: "Every finding is reproduced",
    desc: "A finding is reported only after it has been reproduced and documented with evidence. Scanner output alone is never reported.",
  },
  {
    title: "Standards mapping, not certification",
    desc: "Findings are mapped to frameworks such as OWASP, MITRE ATT&CK, IEC 62443 and the CRA to support your compliance work. We do not issue certificates.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "Assessment Methodology", href: "/methodology" }]}
        eyebrow="Assessment methodology"
        title="From recon to executive report"
        lead={
          <p>
            A repeatable pipeline that combines manual expertise, AI-assisted discovery, and threat
            intelligence correlation - so every finding is reproducible and business-relevant.
          </p>
        }
      />

      <Section className="!border-t-0" labelledBy="principles-h">
        <SectionHead id="principles-h" label="Principles" title="How every assessment is run" />
        <ul className="grid gap-px border border-line-1 bg-line-1 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="bg-bg-0 p-7">
              <h3 className={H3_CLASS}>{p.title}</h3>
              <p className="mt-2 text-fg-1">{p.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint" labelledBy="pipeline-h">
        <SectionHead id="pipeline-h" label="Assessment pipeline" title="Five stages, one accountable team" />
        <ol className="border-t-2 border-fg-0">
          {PIPELINE_STEPS.map((s) => (
            <li key={s.num} className="grid gap-1 border-b border-line-1 py-6 md:grid-cols-[64px_18rem_1fr] md:gap-8">
              <span className="font-mono text-brand">{s.num}</span>
              <h3 className={H3_CLASS}>{s.title}</h3>
              <p className="text-fg-1">{s.desc}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <li key={cap.title} className="flex items-baseline justify-between gap-4 border-t border-line-1 py-4">
              <span className="font-medium text-fg-0">{cap.title}</span>
              <span className="text-right text-sm text-fg-2">{cap.desc}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" labelledBy="chain-h">
        <SectionHead
          id="chain-h"
          label="How an attack actually unfolds"
          title="We follow the same path an attacker would"
          desc="Real intrusions are a chain, not a single flaw. We work the chain end to end and stop where the rules of engagement say to stop."
        />
        <KillChain />
      </Section>

      <Section labelledBy="validation-h" className="!border-t-0">
        <SectionHead
          id="validation-h"
          label="Research and validation"
          title="How a finding is validated"
          desc="Potential vulnerabilities are reviewed, reproduced and verified before they become accepted findings."
        />
        <ValidationFlow />
      </Section>

      <Section tone="tint" labelledBy="deliverables-h">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead
            id="deliverables-h"
            label="Deliverables"
            title="What you receive"
            desc={
              <p>
                Each report is written for both technical and leadership readers. Retesting after you patch
                is available as a separate, discounted engagement. See{" "}
                <Link href="/what-to-expect">what to expect</Link> for timelines.
              </p>
            }
          />
          <ul className="grid content-start gap-x-8 sm:grid-cols-2">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex items-center gap-3 border-b border-line-1 py-4 font-medium text-fg-0">
                <Check aria-hidden="true" className="size-4 shrink-0 text-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
