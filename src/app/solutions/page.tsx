import { ServiceLinks } from "@/components/seo/service-links";
import { SolutionsHeroSection } from "@/components/solutions/solutions-hero-section";
import { SolutionsDomainsSection } from "@/components/solutions/solutions-domains-section";
import { SolutionsIntegrationSection } from "@/components/solutions/solutions-integration-section";
import { SolutionsProcessSection } from "@/components/solutions/solutions-process-section";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, solutionsOverviewSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "ELV & Security Solutions in Ahmedabad",
  description:
    "Integrated ELV solutions in Ahmedabad: CCTV, access control, fire alarm, EPABX, audio-visual, networking and building automation — design to AMC.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />
      <JsonLd data={solutionsOverviewSchema()} />
      <SolutionsHeroSection />
      <SolutionsDomainsSection />
      <SolutionsIntegrationSection />
      <SolutionsProcessSection />
      <ServiceLinks />
    </main>
  );
}
