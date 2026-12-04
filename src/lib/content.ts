import blogData from "@/data/blog-posts.json";
import jobsData from "@/data/jobs.json";
import type { Job } from "@/lib/jobs";
import {
  getArticleMetrics,
  validateArticleDates,
} from "@/lib/article-content";

import {
  getJobCalendarDate,
  getVacancyState,
  isListedVacancyState,
  isPublicVacancyState,
  type VacancyState,
} from "@/lib/job-lifecycle";

export type PublicPost = {
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
  updatedAt?: string;
  readTime?: string;
  author?: string;
  image?: string;
  body?: string | string[];
};

export type PublicJob = Job & {
  status?: string;
  datePosted?: string;
  validThrough?: string;
  updatedAt?: string;
};

export type VacancyEntry = {
  job: PublicJob;
  state: VacancyState;
};

// Static content is bundled at build time.
// No database or API is required.

export function getPublishedPosts(): PublicPost[] {
  const posts: PublicPost[] = blogData.posts;

  return posts.map((post) => {
    validateArticleDates(post);

    return {
      ...post,
      readTime: getArticleMetrics(post.body).readTime,
    };
  });
}

export function getPublishedPost(
  slug: string,
): PublicPost | null {
  return (
    getPublishedPosts().find((post) => post.slug === slug) ??
    null
  );
}

/**
 * Resolve vacancy states using a consistent calendar date
 * for the entire dataset.
 */
function getVacancyEntries(): VacancyEntry[] {
  const today = getJobCalendarDate();
  const jobs: PublicJob[] = jobsData.jobs;

  return jobs.map((job) => ({
    job,
    state: getVacancyState(job, today),
  }));
}

/**
 * Active vacancies for listings, sitemap and public JSON.
 */
export function getPublishedJobs(): PublicJob[] {
  return getVacancyEntries()
    .filter(({ state }) => isListedVacancyState(state))
    .map(({ job }) => job);
}

export function getPublishedJob(
  slug: string,
): PublicJob | null {
  return (
    getPublishedJobs().find((job) => job.slug === slug) ??
    null
  );
}

/**
 * Public detail pages include active and archived vacancies.
 * Draft, scheduled and invalid records are excluded.
 */
export function getJobDetailEntries(): VacancyEntry[] {
  return getVacancyEntries().filter(({ state }) =>
    isPublicVacancyState(state),
  );
}

export function getJobDetail(
  slug: string,
): VacancyEntry | null {
  return (
    getJobDetailEntries().find(({ job }) => job.slug === slug) ??
    null
  );
}
