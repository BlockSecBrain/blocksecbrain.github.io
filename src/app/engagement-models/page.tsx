import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHead } from "@/components/primitives/section";
import { PricingTiers } from "@/components/home/pricing-tiers";
import { ValidationFlow } from "@/components/sections/validation-flow";

export const metadata: Metadata = {
  title: "Engagement Models - Standard, Hybrid, Offensive",
  description:
    "Standard scoped testing, hybrid pay-per-verified-finding testing and offensive security testing. Pricing is agreed in writing during scoping.",
  alternates: { canonical: "/engagement-models" },
};

export default function EngagementModelsPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "Engagement Models", href: "/engagement-models" }]}
        eyebrow="Testing packages"
        title="BlockSecBrain security testing models"
        lead={
          <p>
            Flexible engagement models for organisations that need focused testing, hybrid validation, or
            deeper adversarial assessment across complex environments.
          </p>
        }
      />
      <Section className="!border-t-0" labelledBy="models-h">
        <h2 id="models-h" className="sr-only">Engagement models</h2>
        <PricingTiers headingLevel="h3" />
        <p className="mt-6 max-w-3xl text-sm text-fg-2">
          Every engagement starts with a scoping discussion. Prices, the testing window and the retest
          rate are agreed in writing before testing begins. See{" "}
          <Link href="/what-to-expect">what to expect</Link> for the full engagement process.
        </p>
      </Section>
      <Section tone="tint" labelledBy="validation-h">
        <SectionHead
          id="validation-h"
          align="split"
          label="Research and validation"
          title="Pay only for verified vulnerabilities"
          desc="BlockSecBrain focuses on validated security impact. Potential vulnerabilities are reviewed, reproduced and verified before they become accepted findings - so what you pay for is proven, not theoretical."
        />
        <ValidationFlow />
      </Section>
      <CtaBand />
    </>
  );
}
