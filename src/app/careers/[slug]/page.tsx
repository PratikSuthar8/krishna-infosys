import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompany } from "@/lib/jobs";
import {
  getJobDetail,
  getJobDetailEntries,
} from "@/lib/content";
import { isArchivedVacancyState } from "@/lib/job-lifecycle";
import { buildMetadata } from "@/lib/seo";
import { JobDetailView } from "@/components/careers/job-detail-view";
import { ArchivedJobView } from "@/components/careers/archived-job-view";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, jobPostingSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

const EMPTY_CAREERS_SLUG = "no-current-openings";

export const dynamicParams = false;

export function generateStaticParams() {
  const entries = getJobDetailEntries();

  if (entries.some(({ job }) => job.slug === EMPTY_CAREERS_SLUG)) {
    throw new Error("Reserved career slug is in use.");
  }

  // Keep static export compatible when no detail pages exist.
  if (entries.length === 0) {
    return [{ slug: EMPTY_CAREERS_SLUG }];
  }

  return entries.map(({ job }) => ({
    slug: job.slug,
  }));
}

function isEmptyCareersPage(slug: string): boolean {
  return (
    slug === EMPTY_CAREERS_SLUG &&
    getJobDetailEntries().length === 0
  );
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  if (isEmptyCareersPage(slug)) {
    return buildMetadata({
      title: "No Current Openings",
      description:
        "There are no current vacancy detail pages at Krishna Infosys.",
      path: `/careers/${slug}`,
      noIndex: true,
    });
  }

  const entry = getJobDetail(slug);

  if (!entry) return {};

  const { job, state } = entry;

  if (isArchivedVacancyState(state)) {
    return buildMetadata({
      title: `${job.role} — Vacancy Closed`,
      description:
        "This position is no longer accepting applications. View current career opportunities at Krishna Infosys.",
      path: `/careers/${job.slug}`,
      noIndex: true,
    });
  }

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

  if (isEmptyCareersPage(slug)) {
    return (
      <main className="min-h-[65vh] bg-[#f3f1ec] px-5 pb-20 pt-40 text-[#171717]">
        <div className="mx-auto max-w-xl border border-black/10 bg-white p-8 sm:p-12">
          <h1 className="text-3xl font-semibold tracking-tight">
            No current openings
          </h1>

          <p className="mt-5 leading-7 text-black/55">
            There are no current vacancies available.
            Please check our careers page for future opportunities.
          </p>

          <Link
            href="/careers"
            className="mt-8 inline-flex rounded-full bg-[#f56616] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to careers
          </Link>
        </div>
      </main>
    );
  }

  const entry = getJobDetail(slug);

  if (!entry) notFound();

  const { job, state } = entry;

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
    { name: job.role, path: `/careers/${job.slug}` },
  ]);

  if (state === "closed" || state === "expired") {
    return (
      <main>
        <JsonLd data={breadcrumbs} />
        <ArchivedJobView role={job.role} reason={state} />
      </main>
    );
  }

  const company = getCompany();
  const postingSchema = jobPostingSchema(job);

  return (
    <main>
      <JsonLd data={breadcrumbs} />

      {postingSchema && <JsonLd data={postingSchema} />}

      <JobDetailView job={job} company={company} />
    </main>
  );
}
