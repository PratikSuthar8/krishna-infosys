import blogData from "@/data/blog-posts.json";
import jobsData from "@/data/jobs.json";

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

export type PublicJob = (typeof jobsData.jobs)[number] & {
  status?: "open" | "closed" | "draft";
  datePosted?: string;
  validThrough?: string;
  updatedAt?: string;
};

// Static content is bundled at build time. No database or API is required.
export function getPublishedPosts(): PublicPost[] {
  return blogData.posts;
}
export function getPublishedPost(slug: string): PublicPost | null {
  return getPublishedPosts().find((post) => post.slug === slug) ?? null;
}
export function getPublishedJobs(): PublicJob[] {
  return jobsData.jobs;
}
export function getPublishedJob(slug: string): PublicJob | null {
  return getPublishedJobs().find((job) => job.slug === slug) ?? null;
}
