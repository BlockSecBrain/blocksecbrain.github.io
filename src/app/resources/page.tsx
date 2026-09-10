import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Search, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SecurityGlossary } from "@/components/sections/security-glossary";
import { SelfAssessment } from "@/components/sections/self-assessment";
import { TOOL_GROUPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free security tools and references: passive attack-surface console, a security maturity self-assessment, and a working glossary of terms and frameworks.",
  alternates: { canonical: "/resources" },
};

function SectionHeading({
  label,
  title,
  desc,
}: {
  label?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {label && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
          {label}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
        {title}
      </h2>
      {desc && (
        <p className="mt-4 text-base text-muted-foreground md:text-lg">{desc}</p>
      )}
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-card/30">
        <div className="container mx-auto max-w-7xl px-4 py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground">Resources</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="cyber-grid absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto max-w-4xl px-4 py-14 md:py-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            BlockSecBrain Labs
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Resources
          </h1>
          <p className="mt-6 text-base text-muted-foreground md:text-lg">
            Tools and references we use in our own work, published for anyone
            assessing their exposure. Free to use, no sign-up, nothing stored.
          </p>
        </div>
      </section>

      {/* ===== OSINT Console Teaser ===== */}
      <section className="border-b border-border/60 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Live OSINT Console
            </p>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
              Attack-surface discovery, with real data
            </h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Enter a domain, IP, ASN, or email. The console detects the type
              and runs the available passive intelligence modules - DNS records,
              WHOIS/RDAP registration, GeoIP and hosting, and email
              authentication posture. Modules whose upstream source is
              unreachable report that plainly rather than returning an empty
              result.
            </p>
            <Button asChild size="lg" className="mt-8 cyber-glow">
              <Link href="/osint-console">
                <Search className="size-4" />
                Open OSINT Console
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== Self-Assessment ===== */}
      <section className="border-b border-border/60 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <SectionHeading
            label="Self-Assessment"
            title="Security Maturity Self-Assessment"
            desc="Answer 6 questions across 6 security domains to get an instant maturity score, per-domain breakdown, and tailored service recommendations."
          />
          <div className="mt-8 rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8">
            <SelfAssessment />
          </div>
        </div>
      </section>

      {/* ===== Security Glossary ===== */}
      <section className="border-b border-border/60 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Reference"
            title="Security Glossary"
            desc="A quick reference for the security terms, frameworks, and attack patterns we use across our engagements. Search or filter by domain."
          />
          <div className="mt-8">
            <SecurityGlossary />
          </div>
        </div>
      </section>

      {/* ===== Tooling & Methodology ===== */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <SectionHeading
            label="Tooling & Methodology"
            title="Our security toolchain"
            desc="We combine industry-standard tooling with custom AI-assisted pipelines. Vendor-neutral by design - we pick the right tool for each attack surface, not the one with the best reseller margin."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border/60 bg-card/50 p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold">{group.category}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {group.tools.length} tools
                  </span>
                </div>
                <ul className="space-y-2">
                  {group.tools.map((tool) => (
                    <li key={tool.name}>
                      <p className="text-sm font-medium">{tool.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {tool.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/60 bg-card/30 p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Wrench className="size-4 text-primary" />
              Tool-agnostic methodology
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Our assessments never rely on a single scanner&apos;s output.
              Every finding is manually validated, reproduced, and evidenced -
              tools accelerate, but senior researchers decide. We also build
              custom tooling and AI-assisted discovery pipelines where
              off-the-shelf tools fall short.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
