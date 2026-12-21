import type { Metadata } from "next";
import { CtaBand, H2_CLASS, PageHero, Section } from "@/components/primitives/section";
import { BUSINESS, SITE, SOCIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Verification",
  description:
    "Registered business details for BlockSecBrain Security: Udyam (MSME) registration number, enterprise type, activity codes and official contact channels.",
  alternates: { canonical: "/business-verification" },
};

export default function BusinessVerificationPage() {
  // Labels are the existing About-page business facts, moved here verbatim.
  const rows: [string, string][] = [
    ["Registered Enterprise", BUSINESS.registeredName],
    ["Brand", BUSINESS.brand],
    ["Udyam Registration Number", BUSINESS.udyamNumber],
    ["Enterprise Type", BUSINESS.enterpriseType],
    ["Major Activity", BUSINESS.majorActivity],
    ["Security Consulting Classification", `NIC ${BUSINESS.nicPrimary.code} - ${BUSINESS.nicPrimary.label}`],
    ["Additional Classification", `NIC ${BUSINESS.nicAdditional.code} - ${BUSINESS.nicAdditional.label}`],
    ["Business Commencement", BUSINESS.commencementDate],
    ["Enterprise Registration", BUSINESS.registrationDate],
    ["Official Business Email", BUSINESS.officialEmail],
  ];
  return (
    <>
      <PageHero
        trail={[{ label: "Business Verification", href: "/business-verification" }]}
        eyebrow="Business identity"
        title="Business Verification"
        lead={
          <p>
            BlockSecBrain operates under {BUSINESS.registeredName}, a
            Udyam-registered {BUSINESS.enterpriseType} focused on cybersecurity
            assessment and security consulting.
          </p>
        }
      />
      <Section className="!border-t-0" labelledBy="details-h">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 id="details-h" className={H2_CLASS}>Registration record</h2>
            <dl className="mt-8 border-t-2 border-fg-0">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-fg-1">{k}</dt>
                  <dd className="font-medium text-fg-0">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="space-y-6">
            <div className="border-l-2 border-brand bg-bg-1 p-6">
              <h2 className="text-lg font-semibold text-fg-0">What this registration covers</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">
                {BUSINESS.registeredName} is registered under the Government of
                India&apos;s Udyam Registration system. Udyam registration
                establishes MSME business registration and enterprise identity
                only - it is not a security certification, an accreditation, or
                a government approval of security services.
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">
                The business has been operating since{" "}
                {BUSINESS.commencementDate}. The enterprise was registered under
                Udyam later, on {BUSINESS.registrationDate}.
              </p>
              {BUSINESS.certificateUrl ? (
                <a href={BUSINESS.certificateUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm">
                  View Udyam Registration Certificate
                </a>
              ) : null}
            </div>
            <div className="border border-line-1 p-6">
              <h2 className="text-lg font-semibold text-fg-0">Official channels</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-1">
                These are the only channels operated by {BUSINESS.registeredName}.
                Verify any correspondence claiming to be from BlockSecBrain
                against them.
              </p>
              <ul className="mt-3 space-y-2 text-[0.9375rem]">
                <li>
                  <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">BlockSecBrain on LinkedIn</a>
                </li>
                <li>
                  <a href={`mailto:${BUSINESS.officialEmail}`}>{BUSINESS.officialEmail}</a>
                </li>
              </ul>
            </div>
            <div className="border border-line-1 p-6">
              <h2 className="text-lg font-semibold text-fg-0">How to verify</h2>
              <ul className="mt-3 space-y-2.5 text-[0.9375rem] text-fg-1">
                <li>
                  Check the registration number on the official{" "}
                  <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener noreferrer">
                    Udyam Registration portal
                  </a>
                  .
                </li>
                <li>
                  Confirm our company page on{" "}
                  <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  .
                </li>
                <li>
                  Security contact details are published in our{" "}
                  <a href="/.well-known/security.txt">security.txt</a> file.
                </li>
                <li>
                  For vendor questionnaires, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
