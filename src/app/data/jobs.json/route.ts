import { getPublishedJobs } from "@/lib/content";
import { getCompany } from "@/lib/jobs";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      company: getCompany(),
      jobs: getPublishedJobs(),
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}
