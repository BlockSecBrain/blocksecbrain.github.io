import type { Metadata } from "next";
import { Container, PageHero } from "@/components/primitives/section";
import { OsintConsole } from "@/components/sections/osint-console";

export const metadata: Metadata = {
  title: "OSINT Console - Attack-Surface Discovery",
  description:
    "Passive attack-surface reconnaissance: DNS records, WHOIS/RDAP registration, GeoIP and hosting, and email authentication posture.",
  alternates: { canonical: "/osint-console" },
};

export default function OsintConsolePage() {
  return (
    <>
      <PageHero
        trail={[
          { label: "Resources", href: "/resources" },
          { label: "OSINT Console", href: "/osint-console" },
        ]}
        eyebrow="Live OSINT console"
        title="Passive attack-surface discovery"
        lead={
          <p>
            Enter a domain, IP, ASN, or email. The console detects the type and
            runs the available passive intelligence modules - real DNS records,
            WHOIS/RDAP registration, GeoIP and hosting, and email authentication
            posture. Where an upstream source cannot be reached, the module says
            so rather than reporting an empty result.
          </p>
        }
      />
      <Container className="max-w-[1000px] py-14 md:py-16">
        <OsintConsole />
        <div className="mt-8 border-l-2 border-brand bg-bg-1 p-6">
          <p className="font-semibold text-fg-0">Passive intelligence only</p>
          <p className="mt-1.5 text-[0.9375rem] text-fg-1">
            This console uses passive, publicly-available data sources only - no
            active scanning or intrusive probing of the target. It is intended
            for reconnaissance and attack-surface awareness on assets you own or
            are authorised to assess.
          </p>
        </div>
      </Container>
    </>
  );
}
