import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("red-team-assessment");

export default function Page() {
  return <ServicePage slug="red-team-assessment" />;
}
