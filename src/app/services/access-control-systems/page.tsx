import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { serviceLandings } from "@/data/service-landings";
import { ServiceLandingPage } from "@/components/seo/service-landing-page";

const service = serviceLandings["access-control-systems"];

export const metadata: Metadata = buildMetadata({
  title: service.title,
  description: service.description,
  path: service.path,
});

export default function Page() {
  return <ServiceLandingPage service={service} />;
}
