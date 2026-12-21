import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("iec-62443-security-assessment");

export default function Page() {
  return <ServicePage slug="iec-62443-security-assessment" />;
}
