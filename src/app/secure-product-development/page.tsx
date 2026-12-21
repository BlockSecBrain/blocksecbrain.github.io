import type { Metadata } from "next";
import { ServicePage, generateServiceMetadata } from "@/components/service-page";

export const metadata: Metadata = generateServiceMetadata("secure-product-development");

export default function Page() {
  return <ServicePage slug="secure-product-development" />;
}
