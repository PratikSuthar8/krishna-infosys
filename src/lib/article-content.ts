import { getJobCalendarDate, isValidJobDate } from "@/lib/job-lifecycle";

const WORDS_PER_MINUTE = 200;

type ArticleDates = {
  slug: string;
  date?: string;
  updatedAt?: string;
};

/**
 * The current article content format is plain text.
 * HTML strings require an explicitly sanitized renderer.
 */
export function getArticleParagraphs(body: unknown): string[] {
  if (Array.isArray(body)) {
    return body
      .map(String)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  if (typeof body !== "string") {
    return [];
  }

  if (body.trim().startsWith("<")) {
    throw new Error(
      "Raw HTML article bodies are unsupported. Use plain-text paragraphs."
    );
  }

  return body
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/**
 * Count body words, excluding the title and excerpt.
 * Contractions and hyphenated words count as single words.
 */
export function getArticleMetrics(body: unknown) {
  const paragraphs = getArticleParagraphs(body);
  const text = paragraphs.join(" ");

  const words =
    text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];

  const wordCount = words.length;

  const minutes = wordCount
    ? Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))
    : 0;

  return {
    wordCount,
    minutes,
    readTime: minutes ? `${minutes} min` : undefined,
    duration: minutes ? `PT${minutes}M` : undefined,
  };
}

/**
 * Validate publication dates without fabricating missing dates.
 * Reuse the existing calendar validation and IST date policy.
 */
export function validateArticleDates(post: ArticleDates): void {
  const today = getJobCalendarDate();

  if (
    post.date !== undefined &&
    (!isValidJobDate(post.date) || post.date > today)
  ) {
    throw new Error(`Invalid publication date: ${post.slug}`);
  }

  if (
    post.updatedAt !== undefined &&
    (
      !isValidJobDate(post.updatedAt) ||
      !post.date ||
      post.updatedAt < post.date ||
      post.updatedAt > today
    )
  ) {
    throw new Error(`Invalid article modification date: ${post.slug}`);
  }
}
