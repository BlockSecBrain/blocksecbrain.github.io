import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("security-architecture-review");

export default function Page() {
  return <ServicePage slug="security-architecture-review" />;
}
