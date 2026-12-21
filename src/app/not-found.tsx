import type { Metadata } from "next";
import Link from "next/link";
import { Container, H1_CLASS } from "@/components/primitives/section";
import { PRIMARY_NAV } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-[clamp(64px,10vw,140px)]">
      <Container>
        <p className="font-mono text-sm text-brand">404</p>
        <h1 className={`${H1_CLASS} mt-3`}>Page not found</h1>
        <p className="mt-5 max-w-2xl text-lg text-fg-1">
          The page you requested does not exist or has moved. These links may help:
        </p>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {[PRIMARY_NAV[0], PRIMARY_NAV[1], PRIMARY_NAV[3], PRIMARY_NAV[4]].map((g) => (
            <div key={g.label}>
              <h2 className="text-sm font-semibold text-fg-0">{g.label}</h2>
              <ul className="mt-3 space-y-2">
                {g.items.slice(0, 6).map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} className="text-[0.9375rem] no-underline">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href="/"
          className="mt-12 inline-flex h-12 items-center rounded-[4px] bg-brand px-6 font-semibold text-brand-ink no-underline hover:bg-brand-hi hover:text-brand-ink"
        >
          Return to the homepage
        </Link>
      </Container>
    </section>
  );
}
