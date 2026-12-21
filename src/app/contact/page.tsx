import type { Metadata } from "next";
import { Container, PageHero } from "@/components/primitives/section";
import { ContactForm } from "@/components/sections/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us - Request a Security Assessment",
  description:
    "Request a security assessment or proposal. Describe your scope at a high level; we reply within 24 hours and sign an NDA before technical detail is shared.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        trail={[{ label: "Contact Us", href: "/contact" }]}
        eyebrow="Contact us"
        title="Request an assessment or proposal"
        lead={
          <p>
            Tell us what you need to test and why. We reply within 24 hours with scoping questions or a
            proposal. You can also email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        }
      />
      <section className="py-[clamp(64px,8vw,112px)]">
        <Container>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
