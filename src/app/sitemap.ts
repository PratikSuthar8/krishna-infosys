import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { serviceLandings } from "@/data/service-landings";
import { getPublishedJobs, getPublishedPosts } from "@/lib/content";

export const dynamic = "force-static";

type StaticRoute = {
	path: string;
	lastModified?: string;
};

/* *
 * Include only canonical pages intended for search discovery.
 *
 * lastModified must represent a verified, significant content
 * update in YYYY-MM-DD format.
 *
 * Do not use the current build date or an unrelated Git commit date.
 * Omit lastModified when a reliable date is unavailable.
 */
const staticRoutes: StaticRoute[] = [
  ...Object.values(serviceLandings).map((service) => ({ path: service.path })),
	{ path: "/" },
	{ path: "/about" },
	{ path: "/solutions" },
	{ path: "/solutions/security-access" },
	{ path: "/solutions/communication" },
	{ path: "/solutions/audio-visual" },
	{ path: "/solutions/networking-data" },
	{ path: "/solutions/automation-safety" },
	{ path: "/industries" },
	{ path: "/projects" },
	{ path: "/amc-support" },
	{ path: "/contact" },
	{ path: "/careers" },
	{ path: "/blog", lastModified: "2026-12-03" },
];

/*  *
 * Validate a real calendar date in YYYY-MM-DD format.
 * Reject malformed, impossible and future dates.
 */
function validDate(value?: string): Date | undefined {
	if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		return undefined;
	}

	const date = new Date(`${value}T00:00:00.000Z`);

	if (Number.isNaN(date.getTime())) {
		return undefined;
	}

	if (date.toISOString().slice(0, 10) !== value) {
		return undefined;
	}

	if (date.getTime() > Date.now()) {
		return undefined;
	}

	return date;
}

/* *
 * Select the latest independently validated content date.
 */
function latestKnownDate(...values: (string | undefined)[]): Date | undefined {
	let latest: Date | undefined;

	for (const value of values) {
		const date = validDate(value);

		if (date && (!latest || date.getTime() > latest.getTime())) {
			latest = date;
		}
	}

	return latest;
}

export default function sitemap(): MetadataRoute.Sitemap {
	const entries: MetadataRoute.Sitemap = [];
	const addedUrls = new Set<string>();

	function addEntry(path: string, lastModified?: Date) {
		const url = absoluteUrl(path);

		if (addedUrls.has(url)) {
			return;
		}

		entries.push({
			url,
			...(lastModified ? { lastModified } : {}),
		});

		addedUrls.add(url);
	}

	// Static website pages.
	for (const route of staticRoutes) {
		addEntry(route.path, validDate(route.lastModified));
	}

	// Published career vacancies.
	for (const job of getPublishedJobs()) {
		if (!job.slug) {
			continue;
		}

		addEntry(`/careers/${job.slug}`, latestKnownDate(job.datePosted, job.updatedAt));
	}

	// Published blog articles.
	for (const post of getPublishedPosts()) {
		if (!post.slug) {
			continue;
		}

		addEntry(`/blog/${post.slug}`, latestKnownDate(post.date, post.updatedAt));
	}

	return entries;
}
