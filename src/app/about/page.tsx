import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EnquirySection, H2_CLASS, H3_CLASS, PageHero, Section, SectionHead } from "@/components/primitives/section";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Independent cybersecurity specialists. No product sales, no vendor commissions - outcome-focused testing across firmware, cloud and applications.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
        title: "No Bias",
    desc: "We sell no hardware, software, or vendor products. Ever.",
  },
  {
        title: "Expert-Driven",
    desc: "Every engagement is run by senior researchers, not handed to juniors.",
  },
  {
        title: "Outcome Focused",
    desc: "We measure success by risk reduced, not hours billed.",
  },
  {
        title: "Client-First",
    desc: "Direct engineer access throughout, and discounted retesting once you have patched.",
  },
];
const METHODOLOGY = [
  {
    num: "01",
    title: "Scoping & Rules of Engagement",
    desc: "Align on targets, constraints, and success criteria up front.",
  },
  {
    num: "02",
    title: "Threat Modelling",
    desc: "Map realistic abuse cases before a single test begins.",
  },
  {
    num: "03",
    title: "Execution & Validation",
    desc: "Manual testing with proof-of-concept evidence, not scanner output.",
  },
  {
    num: "04",
    title: "Reporting & Risk Rating",
    desc: "Findings rated by real-world exploitability, not raw CVSS.",
  },
  {
    num: "05",
    title: "Remediation Support",
    desc: "Direct engineer access while your team fixes what we found.",
  },
  {
    num: "06",
    title: "Verification Retest",
    desc: "Once your team patches the findings, we re-test each fix to confirm it holds. Priced separately, agreed at scoping.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Do you sell hardware, software, or security products?",
    a: "No. We sell no hardware, software, or vendor products, and we take no referral fees or commissions. Our only revenue comes from the security assessments we deliver. This keeps every recommendation aligned with your risk reduction, not a sales quota.",
  },
  {
    q: "Who actually runs our engagement?",
    a: "Every engagement is led by senior researchers from start to finish. We do not hand testing off to junior staff after scoping. The engineers who scope the assessment are the same ones who execute it, report it, and support remediation.",
  },
  {
    q: "Do you retest after we patch?",
    a: "Yes. Once your team has patched the reported findings, we re-test each remediated issue to confirm the fix holds. Retesting is a separate, discounted engagement rather than part of the original fee - the rate is agreed in writing during scoping, with no hidden charges. We don't impose a time limit on when you can request it, because patching timelines vary.",
  },
  {
    q: "How is this different from an automated scan or a standard VAPT?",
    a: "Automated scanners report potential issues; they cannot tell you which ones an attacker could actually use against your business. Our work is manual security research: we threat-model the system, chain weaknesses together, and attempt controlled exploitation to prove real impact. Every reported issue is independently reproduced and evidenced with a proof-of-concept, and anything we cannot reproduce is discarded rather than padded into the report.",
  },
  {
    q: "Who is accountable for the quality of the assessment?",
    a: "BlockSecBrain. We own the engagement end to end - scoping, testing, validation of every finding, the final report, and the retest. You have a single accountable point of contact throughout, and we stand behind the technical accuracy of everything we deliver.",
  },
  {
    q: "How do you stay unbiased across firmware, cloud, and applications?",
    a: "We have no vendor partnerships, no reseller agreements, and no product commissions. Our methodology and tooling are selected per engagement based on the attack surface, not commercial incentives. We also build custom tooling and AI-assisted discovery pipelines where off-the-shelf tools fall short.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "About Us", href: "/about" }]}
        eyebrow="Independent cybersecurity specialists"
        title="About BlockSecBrain"
        lead={
          <p>
            We were founded to bridge the gap between what organisations are
            sold and the security validation they actually need - no hardware
            sales, no vendor agenda, just expert-driven, outcome-focused testing
            across firmware, cloud, and applications.
          </p>
        }
      />

      {/* Our Story + Values */}
      <Section className="!border-t-0" labelledBy="story-h">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHead id="story-h" label="Our story" title="Honest guidance over sales targets" className="!mb-6" />
            <div className="space-y-4 text-lg leading-relaxed text-fg-1">
              <p>
                We&apos;re a team of independent cybersecurity specialists who
                believe honest guidance matters more than sales targets. We
                don&apos;t sell hardware, promote products, or chase sales
                quotas. Our focus is entirely on deep expertise and honest
                guidance.
              </p>
              <p>
                Our practice spans firmware, hardware, cloud, web and mobile
                applications, and network infrastructure.
              </p>
            </div>
            <Button asChild className="mt-8">
              <Link href="/contact">Work with us</Link>
            </Button>
          </div>
          <dl className="grid gap-px self-start border border-line-1 bg-line-1 sm:grid-cols-2">
            {VALUES.map((val) => (
              <div key={val.title} className="bg-bg-0 p-6">
                <dt className={H3_CLASS}>{val.title}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-fg-1">{val.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Methodology */}
      <Section tone="tint" labelledBy="deliver-h">
        <SectionHead id="deliver-h" label="Methodology" title="How we deliver" />
        <ol className="border-t-2 border-fg-0">
          {METHODOLOGY.map((step) => (
            <li key={step.num} className="grid gap-1 border-b border-line-1 py-5 md:grid-cols-[64px_20rem_1fr] md:gap-8">
              <span className="font-mono text-brand">{step.num}</span>
              <h3 className="font-semibold text-fg-0">{step.title}</h3>
              <p className="text-fg-1">{step.desc}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-fg-0">
          {["No product sales, ever", "Senior researcher on every engagement", "Discounted post-remediation retest"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check aria-hidden="true" className="size-4 text-brand" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/methodology" className="font-semibold">Read our full assessment methodology</Link>
        </p>
      </Section>

      {/* Business identity summary */}
      <Section labelledBy="identity-h" id="business-identity">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <h2 id="identity-h" className={H2_CLASS}>Business Verification</h2>
            <p className="mt-4 text-lg text-fg-1">
              BlockSecBrain operates under {BUSINESS.registeredName}, a
              Udyam-registered {BUSINESS.enterpriseType} focused on cybersecurity
              assessment and security consulting.
            </p>
          </div>
          <div className="lg:text-right">
            <Button asChild variant="outline">
              <Link href="/business-verification">View registered business details</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="tint" labelledBy="faq-h">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="faq-h" label="Questions" title="Frequently asked" />
          </div>
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="border-t border-line-1">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-line-1">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-fg-0">{item.q}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-fg-1">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>
      <EnquirySection form={<ContactForm />} />
    </>
  );
}
