import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EnquirySection, H3_CLASS, PageHero, Section, SectionHead } from "@/components/primitives/section";

export const metadata: Metadata = {
  title: "What to Expect",
  description:
    "How a BlockSecBrain engagement runs: first call, scoping, rules of engagement, testing, escalation, reporting and retest - before you commit.",
  alternates: { canonical: "/what-to-expect" },
};

const COMMITMENTS = [
  {
    title: "Critical findings are escalated early",
    desc: "Anything putting you at immediate risk goes to your escalation contact the same working day, on the path agreed in the rules of engagement - not held back for the report.",
  },
  {
    title: "Reported findings are reproduced",
    desc: "A finding reaches your report only once we have reproduced it and captured evidence. Anything we cannot reproduce is discarded rather than padded into the report.",
  },
  {
    title: "One accountable team",
    desc: "The people who scope your assessment perform it, write it up, and support your remediation. You are not handed to a different team after signature.",
  },
];

const STAGES = [
  {
    num: "01",
    title: "First conversation",
    desc: "A short call to understand what you are building and what worries you. No pitch. If we are not the right fit for the work, we will say so and tell you what kind of assessor is.",
    yours: "Roughly 30 minutes of your time.",
  },
  {
    num: "02",
    title: "Mutual NDA",
    desc: "Signed before any sensitive technical detail is exchanged. Nothing about your architecture needs to be shared until this is in place.",
    yours: "Your standard NDA is usually fine - we will review and sign it.",
  },
  {
    num: "03",
    title: "Scoping",
    desc: "We agree exactly what is in scope, what is explicitly out, the depth of testing, and the objectives. Cost is confirmed in writing at the end of this stage, before any testing begins.",
    yours: "Access to someone who knows the system's architecture.",
  },
  {
    num: "04",
    title: "Rules of engagement",
    desc: "Timing windows, permitted techniques, systems that must not be touched, escalation contacts, and the constraints that keep testing safe on production and OT environments. Agreed in writing.",
    yours: "Named technical and escalation contacts.",
  },
  {
    num: "05",
    title: "Testing",
    desc: "The team that scoped the work performs it. We work to the agreed rules of engagement and keep you updated as testing progresses rather than going silent until a report lands.",
    yours: "Credentials or environment access as agreed at scoping.",
  },
  {
    num: "06",
    title: "Critical finding escalation",
    desc: "If we find something that puts you at immediate risk, we do not wait for the report. We contact your named escalation path the same working day with enough detail for you to act.",
    yours: "An escalation contact who can act quickly.",
  },
  {
    num: "07",
    title: "Reporting",
    desc: "Confirmed findings with reproduction steps, evidence, attack-path context, business impact, and remediation guidance - plus an executive summary written for people who will not read the technical detail.",
    yours: "Nothing. This stage is ours.",
  },
  {
    num: "08",
    title: "Debrief",
    desc: "A walkthrough with your team. We answer questions, explain the reasoning behind severity ratings, and help prioritise what to fix first.",
    yours: "Whoever will own the remediation work.",
  },
  {
    num: "09",
    title: "Remediation support",
    desc: "Direct access to the engineers who found the issues while your team fixes them. Questions about a specific finding go to the person who wrote it up, not a ticket queue.",
    yours: "Ask us anything while you are fixing.",
  },
  {
    num: "10",
    title: "Retest",
    desc: "Once you have patched, we re-test the remediated findings and confirm whether each fix holds. Retesting is a separate, discounted engagement agreed at scoping, with no time limit on when you request it.",
    yours: "Tell us when you are ready.",
  },
];

const FAQ = [
  {
    q: "How long does an engagement take?",
    a: "It depends entirely on scope, so we will not quote a number here that we cannot stand behind. A tightly scoped web application assessment is typically shorter than a firmware and hardware review of a connected product. You will get a realistic timeline in writing at the scoping stage, before you commit.",
  },
  {
    q: "What if you find nothing significant?",
    a: "That is a legitimate outcome and we report it as one. The report will state what was tested, how, and what was and was not identified within the agreed scope and period - which is itself useful evidence for auditors and customers. Under the Hybrid model, if no findings meet the verified criteria you pay only the minimum engagement fee agreed in writing during scoping.",
  },
  {
    q: "Who sees our data, and what happens to it afterwards?",
    a: "Access is limited to the people working on your engagement. Evidence and findings are handled under the terms of the signed NDA and Statement of Work, which set out storage, retention, and destruction for your engagement specifically.",
  },
  {
    q: "Can you work around our change freeze or maintenance windows?",
    a: "Yes. Timing constraints are part of the rules of engagement. For OT and production environments this is usually the first thing we agree, and testing is planned around your operational calendar rather than ours.",
  },
  {
    q: "What do you need from us to start?",
    a: "A signed scope, the rules of engagement, and whatever access the agreed testing requires - which for a black-box external assessment may be nothing more than a list of in-scope targets and written authorisation.",
  },
];

export default function WhatToExpectPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "What to Expect", href: "/what-to-expect" }]}
        eyebrow="Engagement process"
        title="What to expect from an engagement"
        lead={
          <p>
            If you have not commissioned a security assessment before, the
            process can be opaque. This is how ours runs, end to end - what
            happens at each stage, and what we need from you.
          </p>
        }
      />

      <Section className="!border-t-0" labelledBy="stages-h">
        <h2 id="stages-h" className="sr-only">Engagement stages</h2>
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="border-l-2 border-brand bg-bg-1 p-6 text-[0.9375rem] leading-relaxed text-fg-1">
              Stages 1 to 4 happen before you are committed to anything. Scope,
              cost, and constraints are all agreed in writing before testing
              begins.
            </p>
          </aside>
          <ol className="border-t-2 border-fg-0">
            {STAGES.map((s) => (
              <li key={s.num} className="grid gap-3 border-b border-line-1 py-7 sm:grid-cols-[64px_1fr]">
                <span className="font-mono text-brand">{s.num}</span>
                <div>
                  <h3 className={H3_CLASS}>{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-1">{s.desc}</p>
                  <p className="mt-3 text-sm text-fg-2">
                    <span className="font-semibold text-fg-0">What we need from you:</span> {s.yours}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="tint" labelledBy="throughout-h">
        <SectionHead id="throughout-h" label="Throughout" title="What holds across every engagement" />
        <ul className="grid gap-px border border-line-1 bg-line-1 md:grid-cols-3">
          {COMMITMENTS.map((c) => (
            <li key={c.title} className="bg-bg-0 p-7">
              <h3 className={H3_CLASS}>{c.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-1">{c.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="faq-h">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="faq-h" label="Questions" title="Before you commit" />
          </div>
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="border-t border-line-1">
              {FAQ.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-line-1">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-fg-0">{item.q}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-fg-1">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">Start with a scoping call</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/engagement-models">View engagement models</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
      <EnquirySection form={<ContactForm />} />
    </>
  );
}
