import jobsData from "@/data/jobs.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(jobsData, {
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
}
