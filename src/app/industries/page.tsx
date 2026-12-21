import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, H2_CLASS, PageHero, Section } from "@/components/primitives/section";
import { getService } from "@/lib/services";
import { INDUSTRIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries - Security Assessments by Sector",
  description:
    "Security assessments for SaaS and technology, industrial automation, IoT and connected products, enterprise organisations, automotive and medical devices.",
  alternates: { canonical: "/industries" },
};

/**
 * Sector detail for the industries page. Titles and one-line descriptions are
 * the existing INDUSTRIES entries; the paragraphs describe which assessments
 * apply. No client names, counts or outcomes are claimed.
 */
const SECTORS: { id: string; industry: string; text: string; services: string[] }[] = [
  {
    id: "saas-technology",
    industry: "Cloud & SaaS",
    text: "Multi-tenant platforms are judged on whether one customer can ever reach another's data. Assessments focus on tenant isolation, API authorisation, identity and the cloud configuration behind the product - the questions enterprise customers ask in security reviews.",
    services: ["web-application-security", "api-security-assessment", "cloud-security", "security-architecture-review"],
  },
  {
    id: "industrial-automation",
    industry: "Industrial Automation",
    text: "Control systems must stay available while they are assessed. We work passive-first with your control engineers, review zones, conduits and remote access against IEC 62443, and test controllers only in staging or agreed maintenance windows.",
    services: ["ot-industrial-cybersecurity", "iec-62443-security-assessment", "firewall-infrastructure-security"],
  },
  {
    id: "iot-connected-products",
    industry: "IoT Manufacturers",
    text: "Connected products are attacked through every layer at once - companion apps, cloud APIs, radio and network protocols, firmware and the board itself. Assessments follow the product through those layers and support Cyber Resilience Act readiness.",
    services: ["iot-ot-security", "firmware-security-assessment", "hardware-security-assessment", "cyber-resilience-act-readiness"],
  },
  {
    id: "enterprise",
    industry: "Enterprise Security Teams",
    text: "Internal security teams need independent validation they can take to leadership and auditors. Engagements range from focused application and infrastructure testing to objective-based red team exercises that test detection and response.",
    services: ["firewall-infrastructure-security", "red-team-assessment", "cloud-security", "web-application-security"],
  },
  {
    id: "automotive",
    industry: "Automotive & Connected Devices",
    text: "Vehicle and telematics platforms combine embedded hardware, firmware, mobile apps and backend services. We assess the device and the services it depends on, with testing limits agreed for safety-relevant functions.",
    services: ["hardware-security-assessment", "firmware-security-assessment", "api-security-assessment", "secure-product-development"],
  },
  {
    id: "medical",
    industry: "Medical Devices",
    text: "Connected medical devices need security evidence for regulators and hospital customers. Assessments cover the device, its firmware and its connections to hospital networks and cloud services, and support your secure development documentation.",
    services: ["firmware-security-assessment", "hardware-security-assessment", "secure-product-development", "security-architecture-review"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industry expertise"
        title="Built for regulated and safety-critical industries"
        lead={
          <p>
            We work where a security failure carries operational, contractual, and certification
            consequences - not just reputational ones.
          </p>
        }
      />
      <nav aria-label="Industries on this page" className="border-b border-line-1 bg-bg-1">
        <ul className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
          {SECTORS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-sm font-medium text-fg-1 no-underline hover:text-brand">
                {s.industry}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {SECTORS.map((s, i) => {
        const ind = INDUSTRIES.find((x) => x.title === s.industry);
        return (
          <Section key={s.id} id={s.id} tone={i % 2 ? "tint" : "white"} labelledBy={`${s.id}-h`} className={i === 0 ? "!border-t-0" : ""}>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <h2 id={`${s.id}-h`} className={H2_CLASS}>
                  {s.industry}
                </h2>
                {ind ? <p className="mt-3 text-lg text-fg-2">{ind.desc}</p> : null}
                <p className="mt-6 text-lg leading-relaxed text-fg-1">{s.text}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-fg-0">Relevant assessments</p>
                <ul className="mt-3 border-t border-line-1">
                  {s.services.map((slug) => {
                    const svc = getService(slug)!;
                    return (
                      <li key={slug} className="border-b border-line-1">
                        <Link href={`/${slug}`} className="group flex items-start justify-between gap-6 py-4 no-underline">
                          <span>
                            <span className="block font-semibold text-fg-0 group-hover:text-brand">{svc.title}</span>
                            <span className="mt-1 line-clamp-2 block text-sm text-fg-1">{svc.shortDesc}</span>
                          </span>
                          <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-fg-2 group-hover:text-brand" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Section>
        );
      })}
      <CtaBand />
    </>
  );
}
