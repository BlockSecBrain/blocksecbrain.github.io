import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { KillChain } from "@/components/sections/kill-chain";
import { ValidationFlow } from "@/components/sections/validation-flow";
import { ContactForm } from "@/components/sections/contact-form";
import { CoverageMap } from "@/components/home/coverage-map";
import { PricingTiers } from "@/components/home/pricing-tiers";
import { PIPELINE_STEPS, DELIVERABLES } from "@/lib/engagement";
import { ACTIVE_SERVICES, getService } from "@/lib/services";
import { STATS, INDUSTRIES, CAPABILITIES } from "@/lib/site";
import { Container, Eyebrow, H1_CLASS, H3_CLASS, Section, SectionHead } from "@/components/primitives/section";

// Title and description are inherited from the root layout defaults.
// Only the canonical is set here, per-route.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ_ITEMS = [
  {
    q: "Are you really vendor-independent?",
    a: "Yes. We sell no hardware, software, or vendor products - ever. We take no referral fees or commissions. Every recommendation is based solely on what reduces your risk, not what generates a sale.",
  },
  {
    q: "How fast can you start an engagement?",
    a: "Most engagements start within 1-2 weeks of a signed scope. For critical situations, we can begin within 24-48 hours. Send us your scope and we'll confirm availability immediately.",
  },
  {
    q: "Do you sign NDAs and follow OPSEC?",
    a: "Yes. We sign mutual NDAs before any technical discussion, follow strict OPSEC throughout the engagement, and restrict access to your data to the senior researchers running the assessment.",
  },
  {
    q: "Do you retest after we patch?",
    a: "Yes. Once your team has patched the reported findings, we re-test each remediated issue to confirm the fix holds. Retesting is a separate, discounted engagement rather than part of the original fee - the rate is agreed in writing during scoping, with no hidden charges. We don't impose a time limit on when you can request it, because patching timelines vary.",
  },
  {
    q: "Can you map findings to our compliance frameworks?",
    a: "Yes. We map findings to your specific frameworks - CRA, IEC 62443, ISO 27001, NIST CSF, OWASP, and others - in a single engagement, so you get compliance evidence alongside technical findings.",
  },
  {
    q: "How does the Hybrid 'pay-per-finding' model actually work?",
    a: "You pay for verified vulnerabilities, priced per severity. A vulnerability becomes billable only after BlockSecBrain has independently reviewed it, reproduced it, and documented proof-of-concept evidence - unreproducible or duplicate issues are never charged. If no verified vulnerabilities are found, you pay only the agreed minimum engagement fee, which is set in writing during scoping before testing begins.",
  },
  {
    q: "What counts as a 'verified' vulnerability?",
    a: "A finding is verified only when it has been independently reproduced by BlockSecBrain against the agreed scope and documented with proof-of-concept evidence and a severity rating. Scanner output, theoretical issues, duplicates, and findings we cannot reproduce do not qualify and are never billed.",
  },
];

const ATTACK_SURFACES = [
  { title: "Firmware", desc: "Boot chain, update paths, binaries" },
  { title: "IoT / OT", desc: "Protocols, field devices, industrial edge" },
  { title: "Cloud", desc: "Identity, workloads, exposed services" },
];


/** The original five services keep their cards; the specialist services are listed below them. */
const CORE = [
  "web-application-security",
  "mobile-application-security",
  "cloud-security",
  "firewall-infrastructure-security",
  "iot-ot-security",
].map((s) => getService(s)!);
const SPECIALIST = [
  "api-security-assessment",
  "ot-industrial-cybersecurity",
  "firmware-security-assessment",
  "hardware-security-assessment",
  "red-team-assessment",
].map((s) => getService(s)!);
const PRODUCT = ACTIVE_SERVICES.filter((s) => s.group === "product");


export default function HomePage() {
  return (
    <>
      {/* 2. Hero */}
      <section className="theme-navy navy-vignette">
        <Container className="pb-20 pt-16 md:pb-24 md:pt-24">
          <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow className="!text-brand-hi">Independent cybersecurity services</Eyebrow>
              <h1 className={`${H1_CLASS} mt-5 max-w-[20ch]`}>
                <span className="text-fg-0">We break things professionally &ndash;</span>{" "}
                <span className="text-brand">before attackers break your business.</span>
              </h1>
              <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-fg-1">
                Firmware Security. Hardware Security. Penetration Testing.
                Threat Intelligence. AI-Powered Security Research. We don&apos;t
                sell hardware, promote products, or chase sales targets - we
                deliver unbiased, expert-driven security assessments your
                organisation truly needs. We help with CRA product readiness for
                IoT and OT devices.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/contact">Request Assessment</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/what-to-expect">How an engagement works</Link>
                </Button>
              </div>
              <dl className="mt-12 grid gap-6 border-t border-line-1 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold text-fg-0">Unbiased Services</dt>
                  <dd className="mt-1.5 text-sm text-fg-1">No product pushing. No hardware sales agenda.</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-fg-0">CRA Ready</dt>
                  <dd className="mt-1.5 text-sm text-fg-1">IoT/OT product compliance: CRA, IEC 62443.</dd>
                </div>
              </dl>
            </div>
            <CoverageMap />
          </div>
        </Container>
      </section>

      {/* 3. Credibility and business assurance */}
      <section aria-label="How we work" className="border-b border-line-1 bg-bg-1">
        <Container className="py-12 md:py-14">
          <dl className="grid gap-px border border-line-1 bg-line-1 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col bg-bg-0 p-6">
                <dt className="order-2 mt-3 text-sm font-semibold text-fg-0">{stat.label}</dt>
                <dd className="order-1 text-2xl font-semibold tracking-[-0.02em] text-brand">{stat.value}</dd>
                <dd className="order-3 mt-1 text-sm text-fg-2">{stat.sub}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-fg-1">
            Registered business details are published on our{" "}
            <Link href="/business-verification">business verification</Link> page.
          </p>
        </Container>
      </section>

      {/* 4. Core services */}
      <Section id="services" labelledBy="services-h" className="!border-t-0">
        <SectionHead
          id="services-h"
          align="split"
          label="Our services"
          title="Assessment services matched to the attack surface you have"
          desc="Our specialists run real-world simulations to uncover risk, validate exploitability, and help your organisation remediate with confidence across enterprise, embedded, and cloud attack surfaces."
        />
        <ul className="grid gap-px border border-line-1 bg-line-1 md:grid-cols-2 lg:grid-cols-3">
          {CORE.map((s) => (
            <li key={s.slug} className="group relative flex flex-col bg-bg-0 p-7 transition-colors hover:bg-bg-1">
              <p className="text-xs font-medium tracking-[0.04em] text-fg-2">{s.tag}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em]">
                <Link href={`/${s.slug}`} className="text-fg-0 no-underline after:absolute after:inset-0 hover:text-brand">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-fg-1">{s.shortDesc}</p>
              <ul className="mt-5 space-y-2 border-t border-line-1 pt-5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-fg-1">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Learn more<span className="sr-only"> about {s.title}</span>
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </li>
          ))}
          <li className="flex flex-col bg-bg-1 p-7">
            <h3 className={H3_CLASS}>Specialist assessments</h3>
            <ul className="mt-4 flex-1">
              {SPECIALIST.map((s) => (
                <li key={s.slug} className="border-b border-line-1 last:border-b-0">
                  <Link href={`/${s.slug}`} className="flex min-h-11 items-center justify-between gap-3 text-[0.9375rem] font-medium text-fg-0 no-underline hover:text-brand">
                    {s.title}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-fg-2" />
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </Section>

      {/* 5. Product security expertise */}
      <Section id="product-security" tone="tint" labelledBy="surfaces-h">
        <SectionHead
          id="surfaces-h"
          align="split"
          label="Attack surfaces"
          title="Independent security validation"
          desc="Firmware, devices and cloud. One expert-driven team. Every finding manually reproduced and evidenced."
        />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <ol className="border-t-2 border-fg-0">
            {ATTACK_SURFACES.map((card, i) => (
              <li key={card.title} className="flex gap-6 border-b border-line-1 py-6">
                <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold text-fg-0">{card.title}</h3>
                  <p className="mt-1 text-fg-1">{card.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div>
            <h3 className={H3_CLASS}>Product Security and Compliance</h3>
            <ul className="mt-5 grid gap-px border border-line-1 bg-line-1 sm:grid-cols-2">
              {PRODUCT.map((s) => (
                <li key={s.slug} className="bg-bg-0">
                  <Link href={`/${s.slug}`} className="group flex h-full flex-col p-6 no-underline">
                    <span className="font-semibold text-fg-0 group-hover:text-brand">{s.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-fg-1">{s.shortDesc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 6. Industries */}
      <Section labelledBy="industries-h">
        <SectionHead
          id="industries-h"
          align="split"
          label="Industry expertise"
          title="Built for regulated and safety-critical industries"
          desc="We work where a security failure carries operational, contractual, and certification consequences - not just reputational ones."
        />
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <li key={ind.title} className="border-t border-line-1 py-6">
              <h3 className="text-lg font-semibold text-fg-0">{ind.title}</h3>
              <p className="mt-1 text-fg-1">{ind.desc}</p>
            </li>
          ))}
        </ul>
        <Link href="/industries" className="mt-8 inline-flex items-center gap-1.5 font-semibold no-underline">
          Industries we support <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </Section>

      {/* 7. Methodology */}
      <Section tone="navy" labelledBy="pipeline-h">
        <SectionHead
          id="pipeline-h"
          align="split"
          label="Assessment pipeline"
          title="From recon to executive report"
          desc="A repeatable pipeline that combines manual expertise, AI-assisted discovery, and threat intelligence correlation - so every finding is reproducible and business-relevant."
        />
        <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
          {PIPELINE_STEPS.map((step) => (
            <li key={step.num} className="relative border-t border-line-1 pt-6">
              <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-10 bg-brand" />
              <span className="font-mono text-sm text-brand-hi">{step.num}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-fg-0">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-1">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 border-t border-line-1 pt-14">
          <SectionHead
            label="How an attack actually unfolds"
            title="We follow the same path an attacker would"
            desc="Real intrusions are a chain, not a single flaw. We work the chain end to end and stop where the rules of engagement say to stop."
          />
          <KillChain />
        </div>
        <ul className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <li key={cap.title} className="flex items-baseline justify-between gap-4 border-t border-line-1 py-4">
              <span className="font-medium text-fg-0">{cap.title}</span>
              <span className="text-right text-sm text-fg-2">{cap.desc}</span>
            </li>
          ))}
        </ul>
        <Link href="/methodology" className="mt-10 inline-flex items-center gap-1.5 font-semibold text-brand-hi no-underline">
          Our assessment methodology <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </Section>

      {/* 8. Differentiators */}
      <Section id="validation" labelledBy="validation-h" className="!border-t-0">
        <SectionHead
          id="validation-h"
          align="split"
          label="Research and validation"
          title="Pay only for verified vulnerabilities"
          desc="BlockSecBrain focuses on validated security impact. Potential vulnerabilities are reviewed, reproduced and verified before they become accepted findings - so what you pay for is proven, not theoretical."
        />
        <ValidationFlow />
      </Section>

      {/* 9. Deliverables and engagement models */}
      <Section id="pricing" tone="tint" labelledBy="pricing-h">
        <SectionHead
          id="pricing-h"
          align="split"
          label="Testing packages"
          title="BlockSecBrain security testing models"
          desc="Flexible engagement models for organisations that need focused testing, hybrid validation, or deeper adversarial assessment across complex environments."
        />
        <PricingTiers />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <h3 className={H3_CLASS}>What you receive</h3>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex items-center gap-3 border-b border-line-1 py-3.5 font-medium text-fg-0">
                <Check aria-hidden="true" className="size-4 shrink-0 text-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-h">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="faq-h" label="Questions" title="Frequently asked" />
          </div>
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="border-t border-line-1">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-b border-line-1">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-fg-0">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-fg-1">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      {/* 11. Enquiry */}
      <section id="contact" className="theme-navy navy-vignette py-[clamp(64px,8vw,112px)]">
        <Container>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
