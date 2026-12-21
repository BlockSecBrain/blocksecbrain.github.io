import Link from "next/link";
import { Mail } from "lucide-react";
import { Container, PageHero } from "@/components/primitives/section";
import { SITE } from "@/lib/site";

interface LegalSection {
  num: string;
  title: string;
  body: string;
}

export function LegalPage({
  title,
  description,
  activeTab,
  sections,
}: {
  title: string;
  description: string;
  activeTab: "privacy" | "terms";
  sections: LegalSection[];
}) {
  const href = activeTab === "privacy" ? "/privacy-policy" : "/terms-of-service";
  return (
    <>
      <PageHero
        trail={[{ label: title, href }]}
        eyebrow={activeTab === "privacy" ? "Legal & Privacy" : "Legal & Compliance"}
        title={title}
        lead={<p>{description}</p>}
      >
        <nav aria-label="Legal documents" className="mt-8 flex gap-6 border-b border-line-1">
          {[
            { label: "Privacy Policy", href: "/privacy-policy", key: "privacy" },
            { label: "Terms of Service", href: "/terms-of-service", key: "terms" },
          ].map((t) => (
            <Link
              key={t.key}
              href={t.href}
              aria-current={activeTab === t.key ? "page" : undefined}
              className={`-mb-px border-b-2 pb-3 text-sm font-semibold no-underline ${
                activeTab === t.key ? "border-brand-hi text-fg-0" : "border-transparent text-fg-1 hover:text-fg-0"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </PageHero>

      <section className="py-14 md:py-20">
        <Container className="max-w-[860px]">
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.num}>
                <h2 className="flex items-baseline gap-3 text-xl font-semibold text-fg-0">
                  <span className="font-mono text-sm text-brand">{section.num}</span>
                  {section.title}
                </h2>
                <p className="mt-3 leading-relaxed text-fg-1">{section.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 border-l-2 border-brand bg-bg-1 p-6">
            <h2 className="font-semibold text-fg-0">Contact</h2>
            <p className="mt-2 text-fg-1">For questions about this policy, contact us at:</p>
            <a href={`mailto:${SITE.email}`} className="mt-2 inline-flex items-center gap-2 font-medium">
              <Mail aria-hidden="true" className="size-4" />
              {SITE.email}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
