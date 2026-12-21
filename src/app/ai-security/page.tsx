import type { Metadata } from "next";
import Link from "next/link";
import { Container, H1_CLASS } from "@/components/primitives/section";

/**
 * AI Security Assessment is withdrawn (owner decision 2026-12-10). GitHub Pages
 * cannot send a 301, so this URL serves a noindex page that refreshes to the
 * services overview. The original page is kept in
 * web/backups/blocksecbrain-removed-services-2026-12-21 and the git tag
 * archive/pre-service-removal. A true 301 needs a Cloudflare redirect rule
 * (owner approval required).
 */
export const metadata: Metadata = {
  title: "Service moved",
  description: "This service is no longer offered. See our current security assessment services.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function AiSecurityMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/#services" />
      <section className="py-24">
        <Container className="max-w-3xl">
          <h1 className={H1_CLASS}>This page has moved</h1>
          <p className="mt-5 text-lg text-fg-1">
            This service is no longer offered. You are being redirected to our{" "}
            <Link href="/#services">current services</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
