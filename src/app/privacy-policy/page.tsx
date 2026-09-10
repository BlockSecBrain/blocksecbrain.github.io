import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BlockSecBrain handles website inquiries, assessment scoping details, and communication data.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS = [
  {
    num: "1",
    title: "Information We Collect",
    body: "When you contact BlockSecBrain, we may collect your name, email address, selected service area, and the project details you choose to share through the contact form or direct email.",
  },
  {
    num: "2",
    title: "How We Use Information",
    body: "We use inquiry data to understand your security assessment needs, respond to your request, prepare scoping discussions, and maintain appropriate communication records for authorised engagements.",
  },
  {
    num: "3",
    title: "Confidentiality",
    body: "Security testing discussions may include sensitive technical context. We treat shared information as confidential and restrict use to scoping, delivery, reporting, and client communication.",
  },
  {
    num: "4",
    title: "Third-Party Form Processing",
    body: "The contact form transmits your enquiry through a Cloudflare Worker operated by BlockSecBrain, which forwards it to our business email. The form sets no cookies and the website runs no analytics, advertising, or third-party tracking scripts. If your organisation requires a specific communication path, you can email us directly instead.",
  },
  {
    num: "5",
    title: "Data Retention",
    body: "Enquiries that do not lead to an engagement are retained for up to 24 months so we can pick up a later conversation, then deleted. Engagement data - including testing evidence and reports - is handled under the signed Statement of Work and NDA, which set out storage, access, retention and destruction for that engagement specifically. You can ask us to delete your enquiry at any time.",
  },
  {
    num: "6",
    title: "Contact & Security Reporting",
    body: "For privacy questions, data access requests, or deletion requests, contact info@blocksecbrain.com. To report a security issue with this website or our infrastructure, see our security.txt or email info@blocksecbrain.com - we will acknowledge and will not pursue action against good-faith research.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How BlockSecBrain handles website inquiries, assessment scoping details, and communication data."
      activeTab="privacy"
      sections={SECTIONS}
    />
  );
}
