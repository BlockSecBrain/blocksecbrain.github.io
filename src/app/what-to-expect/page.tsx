import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldAlert, FileText, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "What to Expect",
  description:
    "How a BlockSecBrain engagement runs: first call, scoping, rules of engagement, testing, escalation, reporting and retest - before you commit.",
  alternates: { canonical: "/what-to-expect" },
};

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
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-card/30">
        <div className="container mx-auto max-w-7xl px-4 py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground">What to Expect</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="cyber-grid absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto max-w-4xl px-4 py-14 md:py-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Engagement Process
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            What to expect from an engagement
          </h1>
          <p className="mt-6 text-base text-muted-foreground md:text-lg">
            If you have not commissioned a security assessment before, the
            process can be opaque. This is how ours runs, end to end - what
            happens at each stage, and what we need from you.
          </p>
        </div>
      </section>

      {/* Stages */}
      <section className="border-b border-border/60 py-14 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <ol className="space-y-4">
            {STAGES.map((s) => (
              <li
                key={s.num}
                className="grid gap-4 rounded-xl border border-border/60 bg-card/50 p-5 sm:grid-cols-[56px_1fr]"
              >
                <span className="font-mono text-2xl font-bold text-primary/40">
                  {s.num}
                </span>
                <div>
                  <h2 className="text-base font-semibold">{s.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                  <p className="mt-2.5 text-xs text-muted-foreground/80">
                    <span className="font-medium text-foreground/70">
                      What we need from you:
                    </span>{" "}
                    {s.yours}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm text-muted-foreground">
            Stages 1 to 4 happen before you are committed to anything. Scope,
            cost, and constraints are all agreed in writing before testing
            begins.
          </p>
        </div>
      </section>

      {/* Commitments */}
      <section className="border-b border-border/60 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Throughout
            </p>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              What holds across every engagement
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: ShieldAlert,
                title: "Critical findings are escalated early",
                desc: "Anything putting you at immediate risk goes to your escalation contact the same working day, on the path agreed in the rules of engagement - not held back for the report.",
              },
              {
                icon: FileText,
                title: "Reported findings are reproduced",
                desc: "A finding reaches your report only once we have reproduced it and captured evidence. Anything we cannot reproduce is discarded rather than padded into the report.",
              },
              {
                icon: Lock,
                title: "One accountable team",
                desc: "The people who scope your assessment perform it, write it up, and support your remediation. You are not handed to a different team after signature.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-border/60 bg-card/50 p-5"
              >
                <c.icon className="mb-3 size-5 text-primary" />
                <h3 className="text-sm font-semibold">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border/60 py-14 md:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            Questions
          </p>
          <h2 className="mb-8 text-2xl font-bold tracking-tight">
            Before you commit
          </h2>
          <Accordion type="single" collapsible>
            {FAQ.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="cyber-glow">
              <Link href="/#contact">
                Start with a scoping call
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#pricing">View engagement models</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-20 py-20">
        <div className="pointer-events-none absolute inset-0 cyber-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
