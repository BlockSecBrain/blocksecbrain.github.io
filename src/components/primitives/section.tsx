import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const BASE_URL = "https://blocksecbrain.com";

/** Page-width container used by every section (1200px content, 12-col grid). */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Tone = "white" | "tint" | "navy";
const TONE: Record<Tone, string> = {
  white: "bg-bg-0",
  tint: "bg-bg-1",
  navy: "theme-navy navy-vignette",
};

/** A page band. `tone="navy"` flips every token inside to the dark navy scope. */
export function Section({
  children,
  tone = "white",
  id,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${TONE[tone]} border-t border-line-1 py-[clamp(64px,8vw,112px)] ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Small sentence-case label above a heading, in brand colour. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-semibold text-brand ${className}`}>{children}</p>;
}

export const H1_CLASS =
  "text-[clamp(2.25rem,1.55rem+2.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-fg-0";
export const H2_CLASS =
  "text-[clamp(1.75rem,1.35rem+1.5vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-fg-0";
export const H3_CLASS = "text-lg font-semibold leading-snug text-fg-0";

/**
 * Standard section header. `label` is the section's existing kicker text;
 * `index` and `accent` are accepted for backwards compatibility and not rendered.
 */
export function SectionHead({
  label,
  title,
  desc,
  id,
  align = "left",
  className = "",
}: {
  index?: string;
  label?: string;
  title: string;
  accent?: string;
  desc?: ReactNode;
  id?: string;
  align?: "left" | "split";
  className?: string;
}) {
  if (align === "split") {
    return (
      <header className={`mb-12 grid gap-6 md:mb-14 lg:grid-cols-2 lg:gap-16 ${className}`}>
        <div>
          {label ? <Eyebrow>{label}</Eyebrow> : null}
          <h2 id={id} className={`${H2_CLASS} mt-3`}>
            {title}
          </h2>
        </div>
        {desc ? <div className="self-end text-lg leading-relaxed text-fg-1">{desc}</div> : null}
      </header>
    );
  }
  return (
    <header className={`mb-12 max-w-3xl md:mb-14 ${className}`}>
      {label ? <Eyebrow>{label}</Eyebrow> : null}
      <h2 id={id} className={`${H2_CLASS} mt-3`}>
        {title}
      </h2>
      {desc ? <div className="mt-5 text-lg leading-relaxed text-fg-1">{desc}</div> : null}
    </header>
  );
}

export interface Crumb {
  label: string;
  href: string;
}

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ label: "Home", href: "/" }, ...trail];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${BASE_URL}${c.href === "/" ? "" : c.href}`,
    })),
  };
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-fg-2">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href + i} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-fg-1">
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="text-fg-2 no-underline hover:text-brand-hi">
                      {c.label}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3.5" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

/** Inner-page hero on a navy band: breadcrumbs, eyebrow, H1, lead, actions, aside. */
export function PageHero({
  trail,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  children,
}: {
  trail: Crumb[];
  eyebrow?: ReactNode;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="theme-navy navy-vignette">
      <Container className="pb-16 pt-8 md:pb-20">
        <Breadcrumbs trail={trail} />
        <div className={`mt-12 grid gap-12 ${aside ? "lg:grid-cols-[1.35fr_1fr] lg:items-end" : ""}`}>
          <div className="max-w-3xl">
            {eyebrow ? <Eyebrow className="!text-brand-hi">{eyebrow}</Eyebrow> : null}
            <h1 className={`${H1_CLASS} mt-4`}>{title}</h1>
            {lead ? <div className="mt-6 text-lg leading-relaxed text-fg-1">{lead}</div> : null}
            {actions ? <div className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
          </div>
          {aside ? <div>{aside}</div> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}

/** Closing enquiry band used once at the bottom of inner pages. */
export function CtaBand({
  title = "Discuss your assessment",
  text = "Tell us what you need to test. We reply within 24 hours with scoping questions or a proposal.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="theme-navy navy-vignette border-t border-line-1">
      <Container className="flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-2xl">
          <h2 className={H2_CLASS}>{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-fg-1">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-[4px] bg-brand px-6 text-[0.9375rem] font-semibold text-brand-ink no-underline transition-colors hover:bg-brand-hi hover:text-brand-ink"
          >
            Request an Assessment
          </Link>
          <Link
            href="/engagement-models"
            className="inline-flex h-12 items-center justify-center rounded-[4px] border border-control-edge px-6 text-[0.9375rem] font-semibold text-fg-0 no-underline transition-colors hover:bg-bg-2 hover:text-fg-0"
          >
            View Engagement Models
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** Navy enquiry band holding the existing contact form (keeps its text on every page that had it). */
export function EnquirySection({ form }: { form: ReactNode }) {
  return (
    <section id="contact" className="theme-navy navy-vignette border-t border-line-1 py-[clamp(64px,8vw,112px)]">
      <Container>{form}</Container>
    </section>
  );
}
