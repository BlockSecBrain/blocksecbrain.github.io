import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SecurityGlossary } from "@/components/sections/security-glossary";
import { SelfAssessment } from "@/components/sections/self-assessment";
import { CtaBand, H3_CLASS, PageHero, Section, SectionHead } from "@/components/primitives/section";
import { TOOL_GROUPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free security tools and references: passive attack-surface console, a security maturity self-assessment, and a working glossary of terms and frameworks.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "Resources", href: "/resources" }]}
        eyebrow="BlockSecBrain Labs"
        title="Resources"
        lead={
          <p>
            Tools and references we use in our own work, published for anyone
            assessing their exposure. Free to use, no sign-up, nothing stored.
          </p>
        }
      />

      {/* OSINT Console */}
      <Section className="!border-t-0" labelledBy="osint-h">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <SectionHead
            id="osint-h"
            className="!mb-0"
            label="Live OSINT console"
            title="Attack-surface discovery, with real data"
            desc="Enter a domain, IP, ASN, or email. The console detects the type and runs the available passive intelligence modules - DNS records, WHOIS/RDAP registration, GeoIP and hosting, and email authentication posture. Modules whose upstream source is unreachable report that plainly rather than returning an empty result."
          />
          <div className="lg:text-right">
            <Button asChild size="lg">
              <Link href="/osint-console">Open OSINT Console</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Self-assessment */}
      <Section tone="tint" labelledBy="self-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead
            id="self-h"
            label="Self-assessment"
            title="Security Maturity Self-Assessment"
            desc="Answer 5 questions across 5 security domains to get an instant maturity score, per-domain breakdown, and tailored service recommendations."
          />
          <div className="border border-line-1 bg-bg-0 p-6 md:p-8">
            <SelfAssessment />
          </div>
        </div>
      </Section>

      {/* Glossary */}
      <Section labelledBy="glossary-h">
        <SectionHead
          id="glossary-h"
          label="Reference"
          title="Security Glossary"
          desc="A quick reference for the security terms, frameworks, and attack patterns we use across our engagements. Search or filter by domain."
        />
        <SecurityGlossary />
      </Section>

      {/* Tooling */}
      <Section tone="tint" labelledBy="tools-h">
        <SectionHead
          id="tools-h"
          label="Tooling and methodology"
          title="Our security toolchain"
          desc="We combine industry-standard tooling with custom AI-assisted pipelines. Vendor-neutral by design - we pick the right tool for each attack surface, not the one with the best reseller margin."
        />
        <div className="grid gap-px border border-line-1 bg-line-1 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_GROUPS.map((group) => (
            <div key={group.category} className="bg-bg-0 p-6">
              <div className="flex items-baseline justify-between">
                <h3 className={H3_CLASS}>{group.category}</h3>
                <span className="text-sm text-fg-2">{group.tools.length} tools</span>
              </div>
              <ul className="mt-4 space-y-3">
                {group.tools.map((tool) => (
                  <li key={tool.name}>
                    <p className="font-medium text-fg-0">{tool.name}</p>
                    <p className="text-sm text-fg-1">{tool.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-3xl border-l-2 border-brand bg-bg-0 p-6">
          <h3 className={H3_CLASS}>Tool-agnostic methodology</h3>
          <p className="mt-2 text-fg-1">
            Our assessments never rely on a single scanner&apos;s output.
            Every finding is manually validated, reproduced, and evidenced -
            tools accelerate, but senior researchers decide. We also build
            custom tooling and AI-assisted discovery pipelines where
            off-the-shelf tools fall short.
          </p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
