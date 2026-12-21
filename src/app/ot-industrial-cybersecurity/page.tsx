import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("ot-industrial-cybersecurity");

export default function Page() {
  return <ServicePage slug="ot-industrial-cybersecurity" />;
}
