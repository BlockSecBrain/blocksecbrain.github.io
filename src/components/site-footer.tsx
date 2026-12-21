import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { Mail, Clock, Linkedin } from "lucide-react";
import {
  SITE,
  BUSINESS,
  SOCIAL,
  FOOTER_SERVICES,
  FOOTER_PRODUCT,
  FOOTER_COMPANY,
  FOOTER_RESOURCES,
  FOOTER_LEGAL,
} from "@/lib/site";

function FooterList({ title, items }: { title: string; items: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-fg-0">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="text-sm text-fg-1 no-underline transition-colors hover:text-brand-hi">
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="theme-navy mt-auto border-t border-line-1">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 xl:grid-cols-[1fr_3.4fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-1">
              Independent cybersecurity specialists. Firmware, hardware, and cloud
              security assessments - with zero vendor bias.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 text-fg-1 no-underline transition-colors hover:text-brand-hi"
              >
                <Mail aria-hidden="true" className="size-4" />
                {SITE.email}
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-fg-1 no-underline transition-colors hover:text-brand-hi"
              >
                <Linkedin aria-hidden="true" className="size-4" />
                BlockSecBrain on LinkedIn
              </a>
              <p className="flex items-center gap-2 text-fg-2">
                <Clock aria-hidden="true" className="size-4" />
                Response within 24h
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.25fr_1fr_1fr]">
            <FooterList title="Services" items={FOOTER_SERVICES} />
            <FooterList title="Product Security" items={FOOTER_PRODUCT} />
            <FooterList title="Company" items={FOOTER_COMPANY} />
            <div className="space-y-10">
              <FooterList title="Resources" items={FOOTER_RESOURCES} />
              <FooterList title="Legal" items={FOOTER_LEGAL} />
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line-1 pt-6 text-xs text-fg-2">
          <p>
            {BUSINESS.registeredName} &middot; Udyam Registered {BUSINESS.enterpriseType} &middot; Udyam
            Registration No. <span className="whitespace-nowrap">{BUSINESS.udyamNumber}</span>{" "}
            &middot;{" "}
            <Link href="/business-verification" className="text-fg-1 hover:text-brand-hi">
              Business verification
            </Link>
          </p>
          <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row">
            <p>{SITE.copyright}</p>
            <p>{SITE.taglineLong}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
