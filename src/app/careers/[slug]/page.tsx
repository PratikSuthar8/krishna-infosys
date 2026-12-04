import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCompany } from "@/lib/jobs";
import { getPublishedJob, getPublishedJobs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { JobDetailView } from "@/components/careers/job-detail-view";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, jobPostingSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const jobs = await getPublishedJobs();

  return jobs.map((job) => ({
    slug: job.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getPublishedJob(slug);

  if (!job) return {};

  return buildMetadata({
    title: `${job.role} Jobs in Ahmedabad`,
    description:
      job.summary ||
      `${job.role} opening at Krishna Infosys, Ahmedabad. Apply by email.`,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const job = await getPublishedJob(slug);

  if (!job) notFound();

  const company = getCompany();
  const postingSchema = jobPostingSchema(job);

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: job.role, path: `/careers/${job.slug}` },
        ])}
      />

      {postingSchema && <JsonLd data={postingSchema} />}

      <JobDetailView job={job} company={company} />
    </main>
  );
}
