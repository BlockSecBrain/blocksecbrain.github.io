import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container, EnquirySection, H2_CLASS, H3_CLASS, PageHero } from "@/components/primitives/section";
import { ContactForm } from "@/components/sections/contact-form";
import { getService, type ServiceData } from "@/lib/services";
import { DELIVERABLES } from "@/lib/engagement";

const BASE_URL = "https://blocksecbrain.com";


/** Device layers for the layered-stack diagram (device layout). */
const LAYERS = [
  { key: "cloud", label: "Cloud & backend services" },
  { key: "app", label: "Mobile & companion apps" },
  { key: "network", label: "Network & industrial protocols" },
  { key: "firmware", label: "Firmware, OS & boot chain" },
  { key: "hardware", label: "Hardware, buses & debug interfaces" },
];
const ACTIVE_LAYERS: Record<string, string[]> = {
  "iot-ot-security": ["cloud", "app", "network", "firmware", "hardware"],
  "ot-industrial-cybersecurity": ["network", "firmware"],
  "firmware-security-assessment": ["firmware"],
  "hardware-security-assessment": ["hardware", "firmware"],
};

type Block = { id: string; title: string; node: ReactNode };

function SectionBlock({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-line-1 py-14 first:border-t-0 first:pt-0 md:py-16">
      <h2 id={`${id}-h`} className={`${H2_CLASS} !text-[clamp(1.5rem,1.25rem+1vw,2rem)]`}>
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function LayerStack({ slug }: { slug: string }) {
  const active = ACTIVE_LAYERS[slug] ?? [];
  return (
    <figure className="border border-line-1 bg-bg-1 p-5" aria-label="Layers of a connected product covered by this assessment">
      <figcaption className="mb-4 text-sm font-semibold text-fg-1">Layers covered by this assessment</figcaption>
      <ol className="space-y-1.5">
        {LAYERS.map((l, i) => {
          const on = active.includes(l.key);
          return (
            <li
              key={l.key}
              style={{ marginInline: `${i * 10}px` }}
              className={`flex items-center justify-between border px-4 py-3 text-sm ${
                on ? "border-brand bg-brand-wash font-semibold text-fg-0" : "border-line-1 text-fg-2"
              }`}
            >
              {l.label}
              {on ? <Check aria-label="in scope" className="size-4 text-brand" /> : <span className="sr-only">not in scope</span>}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function HeroAside({ service }: { service: ServiceData }) {
  const layout = service.layout ?? "application";
  if (layout === "device") return <LayerStack slug={service.slug} />;
  if (layout === "programme") {
    return (
      <div className="border border-line-1 bg-bg-1 p-6">
        <p className="text-sm font-semibold text-fg-1">Engagement phases</p>
        <ol className="mt-4 space-y-0">
          {service.methodology.map((m) => (
            <li key={m.num} className="flex gap-4 border-t border-line-1 py-3 first:border-t-0">
              <span className="font-mono text-sm text-brand">{m.num}</span>
              <span className="text-sm font-medium text-fg-0">{m.title}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div className="border border-line-1 bg-bg-1 p-6">
      <p className="text-sm font-semibold text-fg-1">At a glance</p>
      <ul className="mt-4 space-y-3">
        {service.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-[0.9375rem] text-fg-0">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) return null;
  const layout = service.layout ?? "application";
  const isProduct = service.group === "product";

  const related = service.related
    .map((r) => getService(r))
    .filter((s): s is ServiceData => Boolean(s));
  const deliverables = service.deliverables ?? DELIVERABLES;

  // ---- blocks -------------------------------------------------------------
  const challenges: Block | null = service.challenges
    ? {
        id: "challenges",
        title: "Business security challenges",
        node: (
          <div className="grid gap-px border border-line-1 bg-line-1 md:grid-cols-3">
            {service.challenges.map((c) => (
              <div key={c.title} className="bg-bg-0 p-6">
                <h3 className={H3_CLASS}>{c.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">{c.desc}</p>
              </div>
            ))}
          </div>
        ),
      }
    : null;

  const objectives: Block = {
    id: "objectives",
    title: "What we try to prove",
    node: (
      <div>
        <p className="max-w-2xl text-fg-1">
          Testing is driven by attacker objectives, not a checklist. These
          are the questions we set out to answer.
        </p>
        <p className="mt-6 font-semibold text-fg-0">Within the agreed scope, can an attacker:</p>
        <ul className="mt-3 border-t border-line-1">
          {service.provePoints.map((p) => (
            <li key={p} className="flex gap-4 border-b border-line-1 py-4 text-fg-0">
              <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-fg-2">
          Which of these apply is set during scoping. We test the
          scenarios agreed for your environment and report what the
          testing established - not every scenario that could
          theoretically exist.
        </p>
      </div>
    ),
  };

  const scope: Block | null = service.scope
    ? {
        id: "scope",
        title: "Assessment scope",
        node: (
          <table className="w-full border-collapse text-left text-[0.9375rem]">
            <caption className="sr-only">Assessment scope for {service.title}</caption>
            <thead>
              <tr className="border-b-2 border-fg-0">
                <th scope="col" className="w-1/3 py-3 pr-6 text-sm font-semibold text-fg-0">Area</th>
                <th scope="col" className="py-3 text-sm font-semibold text-fg-0">What is assessed</th>
              </tr>
            </thead>
            <tbody>
              {service.scope.map((r) => (
                <tr key={r.area} className="border-b border-line-1 align-top">
                  <th scope="row" className="py-4 pr-6 font-semibold text-fg-0">{r.area}</th>
                  <td className="py-4 text-fg-1">{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ),
      }
    : null;

  const capabilities: Block = {
    id: "capabilities",
    title: "Focus areas",
    node: (
      <div className="space-y-10">
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {service.focusAreas.map((a) => (
            <li key={a} className="flex items-start gap-3 border-b border-line-1 py-4 font-medium text-fg-0">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
              {a}
            </li>
          ))}
        </ul>
        <div>
          <h3 className={H3_CLASS}>Technologies we test</h3>
          <dl className="mt-4 grid gap-6 sm:grid-cols-2">
            {service.coverage.map((g) => (
              <div key={g.category}>
                <dt className="text-sm font-semibold text-fg-1">{g.category}</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-fg-0">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    ),
  };

  const methodology: Block = {
    id: "methodology",
    title: "Our process",
    node: (
      <ol className={layout === "programme" ? "relative ml-3 border-l border-line-1" : "border-t-2 border-fg-0"}>
        {service.methodology.map((m) =>
          layout === "programme" ? (
            <li key={m.num} className="relative pb-8 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 bg-brand" />
              <p className="font-mono text-sm text-brand">Phase {m.num}</p>
              <h3 className={`${H3_CLASS} mt-1`}>{m.title}</h3>
              <p className="mt-1.5 text-fg-1">{m.desc}</p>
            </li>
          ) : (
            <li key={m.num} className="grid gap-1 border-b border-line-1 py-5 sm:grid-cols-[56px_minmax(0,16rem)_1fr] sm:gap-6">
              <span className="font-mono text-sm text-brand">{m.num}</span>
              <h3 className="font-semibold text-fg-0">{m.title}</h3>
              <p className="text-fg-1">{m.desc}</p>
            </li>
          ),
        )}
      </ol>
    ),
  };

  const standards: Block = {
    id: "standards",
    title: "Compliance mapping",
    node: (
      <div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {service.standards.map((s) => (
            <li key={s} className="border-b border-line-1 py-3 font-medium text-fg-0">{s}</li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl text-sm text-fg-2">
          Findings are mapped to these frameworks to support your compliance work. Alignment with a
          standard is not a certification: BlockSecBrain does not issue certificates or conformity
          assessments.
        </p>
      </div>
    ),
  };

  const prerequisites: Block | null = service.prerequisites
    ? {
        id: "prerequisites",
        title: "Assessment prerequisites",
        node: (
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {service.prerequisites.map((p) => (
              <li key={p} className="flex items-start gap-3 border-b border-line-1 py-4 text-fg-0">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-fg-2" />
                {p}
              </li>
            ))}
          </ul>
        ),
      }
    : null;

  const deliverablesBlock: Block = {
    id: "deliverables",
    title: "What you receive",
    node: (
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {deliverables.map((d) => (
            <li key={d} className="flex items-center gap-3 border-b border-line-1 py-4 font-medium text-fg-0">
              <Check aria-hidden="true" className="size-4 shrink-0 text-brand" />
              {d}
            </li>
          ))}
        </ul>
        <div id="retesting" className="border-l-2 border-brand bg-bg-1 p-6">
          <h3 className={H3_CLASS}>Remediation and retesting</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">
            Once you have patched, retesting and a retest report are
            available as a separate, discounted engagement - the rate is
            agreed in writing during scoping.
          </p>
        </div>
      </div>
    ),
  };

  const faq: Block = {
    id: "faq",
    title: "Frequently asked",
    node: (
      <Accordion type="single" collapsible className="border-t border-line-1">
        {service.faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-line-1">
            <AccordionTrigger className="py-5 text-left text-base font-semibold text-fg-0">{f.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-[0.9375rem] leading-relaxed text-fg-1">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    ),
  };

  const order: (Block | null)[] =
    layout === "device"
      ? [challenges, capabilities, scope, prerequisites, objectives, methodology, standards, deliverablesBlock, faq]
      : layout === "programme"
        ? [challenges, methodology, scope, objectives, deliverablesBlock, prerequisites, standards, faq]
        : [challenges, scope, objectives, capabilities, methodology, standards, prerequisites, deliverablesBlock, faq];
  const blocks = order.filter((b): b is Block => Boolean(b));

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDesc,
    url: `${BASE_URL}/${service.slug}`,
    provider: { "@type": "Organization", name: "BlockSecBrain", url: BASE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <PageHero
        trail={[
          isProduct
            ? { label: "Product Security", href: "/#product-security" }
            : { label: "Services", href: "/#services" },
          { label: service.title, href: `/${service.slug}` },
        ]}
        eyebrow={isProduct ? "Product security & compliance" : "Security assessment"}
        title={service.title}
        lead={<p>{service.heroDesc}</p>}
        actions={
          <>
            <Button asChild size="lg">
              <Link href="/contact">Request Assessment</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/engagement-models">View Engagement Models</Link>
            </Button>
          </>
        }
        aside={<HeroAside service={service} />}
      >
        <div className="mt-10 border-t border-line-1 pt-6">
          <p className="text-sm text-fg-2">
            <span className="sr-only">Focus: </span>
            {service.tag}
          </p>
          {layout !== "application" ? (
            <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-fg-1">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-hi" />
                  {b}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </PageHero>

      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-sm font-semibold text-fg-0">On this page</p>
              <ul className="mt-3 border-l border-line-1">
                {blocks.map((b) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="block py-1.5 pl-4 text-sm text-fg-1 no-underline hover:text-brand">
                      {b.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#related" className="block py-1.5 pl-4 text-sm text-fg-1 no-underline hover:text-brand">
                    Related assessments
                  </a>
                </li>
              </ul>
            </div>
          </nav>
          <div className="min-w-0">
            {blocks.map((b) => (
              <SectionBlock key={b.id} id={b.id} title={b.title}>
                {b.node}
              </SectionBlock>
            ))}
          </div>
        </div>
      </Container>

      <section id="related" aria-labelledby="related-h" className="border-t border-line-1 bg-bg-1 py-16 md:py-20">
        <Container>
          <h2 id="related-h" className={`${H2_CLASS} !text-[clamp(1.5rem,1.25rem+1vw,2rem)]`}>
            Related assessments
          </h2>
          <ul className="mt-8 grid gap-px border border-line-1 bg-line-1 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="bg-bg-0">
                <Link href={`/${r.slug}`} className="group flex h-full flex-col p-6 no-underline">
                  <span className="text-lg font-semibold text-fg-0 group-hover:text-brand">{r.title}</span>
                  <span className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-fg-1">{r.shortDesc}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Learn more <span className="sr-only">about {r.title}</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <EnquirySection form={<ContactForm />} />
    </>
  );
}

export function generateServiceMetadata(slug: string) {
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.metaDesc,
    alternates: { canonical: `/${service.slug}` },
    openGraph: {
      title: `${service.title} | BlockSecBrain`,
      description: service.metaDesc,
      url: `/${service.slug}`,
      siteName: "BlockSecBrain",
      type: "website",
      images: [{ url: "/og-hero.png", width: 1200, height: 630, alt: `${service.title} - BlockSecBrain` }],
    },
  };
}
