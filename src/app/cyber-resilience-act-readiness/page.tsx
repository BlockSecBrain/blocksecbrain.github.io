import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("cyber-resilience-act-readiness");

export default function Page() {
  return <ServicePage slug="cyber-resilience-act-readiness" />;
}
