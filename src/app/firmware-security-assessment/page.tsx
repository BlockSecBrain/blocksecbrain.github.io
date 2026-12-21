import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("firmware-security-assessment");

export default function Page() {
  return <ServicePage slug="firmware-security-assessment" />;
}
