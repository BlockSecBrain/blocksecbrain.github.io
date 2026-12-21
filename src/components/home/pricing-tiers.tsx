import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_TIERS } from "@/lib/engagement";

/** The three engagement models, as hairline-ruled columns. */
export function PricingTiers({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="grid gap-px border border-line-1 bg-line-1 lg:grid-cols-3">
      {PRICING_TIERS.map((tier) => (
        <div
          key={tier.name}
          className={`relative flex flex-col p-8 ${tier.popular ? "bg-brand-wash" : "bg-bg-0"}`}
        >
          {tier.popular ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-brand" /> : null}
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-brand">{tier.badge}</p>
            {tier.popular ? (
              <span className="border border-brand px-2 py-0.5 text-xs font-semibold text-brand">Most Popular</span>
            ) : null}
          </div>
          <H className="mt-5 text-xl font-semibold tracking-[-0.01em] text-fg-0">{tier.name}</H>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">{tier.desc}</p>
          <ul className="mt-6 flex-1 space-y-3 border-t border-line-1 pt-6">
            {tier.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-fg-0">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8" variant={tier.popular ? "default" : "outline"}>
            <Link href={tier.href}>{tier.cta}</Link>
          </Button>
        </div>
      ))}
    </div>
  );
}
