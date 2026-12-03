"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Clock,
  X,
} from "lucide-react";

import type { PublicPost } from "@/lib/content";

type Post = Pick<
  PublicPost,
  "slug" | "title" | "excerpt" | "category" | "date" | "readTime"
>;

/* =========================================================
   DATE FORMATTING
========================================================= */

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(date?: string) {
  if (!date) return "";

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime())
    ? date
    : dateFormatter.format(parsed);
}

/* =========================================================
   TECHNICAL ARTICLE ILLUSTRATIONS
========================================================= */

function ArticleArtwork({ category }: { category?: string }) {
  const type = category?.toLowerCase();

  const networking = type === "networking";
  const support = type === "support";

  const accent = networking
    ? "#48746e"
    : support
      ? "#9b652d"
      : "#d55a16";

  const paper = networking
    ? "#e9f0ec"
    : support
      ? "#f3eadc"
      : "#f3e9de";

  const line = networking
    ? "#b4cbc2"
    : support
      ? "#d8c5a8"
      : "#ddc7b2";

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: paper }}
    >
      {/* Engineering grid background */}

      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(${line} 1px, transparent 1px),
            linear-gradient(90deg, ${line} 1px, transparent 1px)
          `,
          backgroundSize: "25px 25px",
        }}
      />

      <svg
        viewBox="0 0 440 280"
        fill="none"
        className="absolute inset-0 h-full w-full transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          stroke={line}
          strokeWidth="1"
          strokeDasharray="4 5"
        >
          <path d="M55 40H385V240H55zM220 22V258M35 140H405" />

          <circle cx="220" cy="140" r="112" />
        </g>

        {networking ? (
          /* Networking illustration */

          <g
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="145"
              y="100"
              width="150"
              height="80"
              rx="7"
              fill={paper}
            />

            <path d="M145 126H295M145 155H295M220 100V65H105V100M220 65H335V100M175 180V215H105V195M265 180V215H335V195" />

            {[165, 187, 209, 231, 253, 275].map((x) => (
              <rect
                key={x}
                x={x - 5}
                y="136"
                width="10"
                height="9"
                rx="1"
                fill={accent}
              />
            ))}

            {[105, 335].map((x) => (
              <g key={x}>
                <rect
                  x={x - 24}
                  y="100"
                  width="48"
                  height="36"
                  rx="5"
                  fill={paper}
                />

                <rect
                  x={x - 24}
                  y="159"
                  width="48"
                  height="36"
                  rx="5"
                  fill={paper}
                />

                <path
                  d={`M${x - 12} 118h24M${x - 12} 177h24`}
                />
              </g>
            ))}

            <path d="M200 116h40M200 166h40" />

            <circle
              cx="220"
              cy="65"
              r="5"
              fill={accent}
            />
          </g>
        ) : support ? (
          /* AMC and support illustration */

          <g
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="128"
              y="55"
              width="168"
              height="174"
              rx="10"
              fill={paper}
            />

            <rect
              x="177"
              y="43"
              width="70"
              height="25"
              rx="5"
              fill={paper}
            />

            {[96, 126, 156, 186].map((y) => (
              <g key={y}>
                <rect
                  x="148"
                  y={y}
                  width="15"
                  height="15"
                  rx="3"
                />

                <path
                  d={`M151 ${y + 7}l4 4 7 -9M177 ${y + 8}h85`}
                />
              </g>
            ))}

            <circle
              cx="308"
              cy="194"
              r="47"
              fill={paper}
            />

            <circle
              cx="308"
              cy="194"
              r="34"
              strokeDasharray="3 5"
            />

            <path
              d="M308 174v22l15 9M292 153l16 -7 16 7"
              strokeWidth="3"
            />
          </g>
        ) : (
          /* Engineering and ELV design illustration */

          <g
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M73 78H367V202H73zM73 124H367M157 78V202M281 78V202M157 165H281"
              fill={paper}
            />

            <path
              d="M92 98H139V113H92zM301 98H348V113H301zM92 174H139V190H92zM301 174H348V190H301z"
              strokeWidth="1.5"
            />

            <path
              d="M111 118V145H220V97M220 145H329V118M220 145V182M111 145V167M329 145V167"
              strokeDasharray="5 5"
              strokeWidth="2.5"
            />

            {[
              [111, 118],
              [329, 118],
              [111, 167],
              [329, 167],
              [220, 97],
              [220, 182],
            ].map(([x, y]) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="6"
                fill={paper}
              />
            ))}

            <rect
              x="207"
              y="132"
              width="26"
              height="26"
              rx="5"
              fill={accent}
            />

            <path
              d="M214 145h12M220 139v12"
              stroke="white"
            />

            <path
              d="M73 64H367M73 60v8M367 60v8M388 78V202M384 78h8M384 202h8"
              strokeWidth="1"
            />
          </g>
        )}
      </svg>

      <span
        className="absolute bottom-4 left-4 font-mono text-[10px] font-medium uppercase tracking-[0.13em]"
        style={{ color: accent }}
      >
        {networking
          ? "Infrastructure / 03"
          : support
            ? "Reliability / 02"
            : "System design / 01"}
      </span>

      <span
        className="absolute right-4 top-4 h-2 w-2 rounded-full"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}

/* =========================================================
   ARTICLE METADATA
========================================================= */

function PostMeta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-muted">
      {post.date && (
        <time dateTime={post.date}>
          {formatDate(post.date)}
        </time>
      )}

      {post.date && post.readTime && (
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full bg-[#b9b3ab]"
        />
      )}

      {post.readTime && (
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} aria-hidden="true" />
          {post.readTime} read
        </span>
      )}
    </div>
  );
}

/* =========================================================
   CATEGORY LABEL
========================================================= */

function Category({ value }: { value?: string }) {
  return (
    <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#c44a08]">
      {value || "Article"}
    </span>
  );
}

/* =========================================================
   FEATURED ARTICLE
========================================================= */

function FeaturedArticle({ post }: { post: Post }) {
  return (
    <article className="mb-12 sm:mb-16">
      <Link
        href={`/blog/${post.slug}`}
        className="group focus-ring grid overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_12px_40px_-32px_rgba(0,0,0,0.25)] transition-colors hover:border-[#d5b397] lg:grid-cols-[1.05fr_1fr]"
      >
        {/* Featured article artwork */}

        <div className="relative min-h-[250px] overflow-hidden sm:min-h-[310px] lg:min-h-[360px]">
          <ArticleArtwork category={post.category} />

          <span className="absolute left-5 top-5 rounded-full bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground shadow-sm">
            Featured article
          </span>
        </div>

        {/* Featured article content */}

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <Category value={post.category} />

          <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,3.15rem)] font-semibold leading-[1.09] tracking-[-0.045em] text-foreground transition-colors group-hover:text-[#c44a08]">
            {post.title}
          </h2>

          {post.excerpt && (
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6">
            <PostMeta post={post} />
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-5 text-sm font-semibold text-foreground">
            Read featured article

            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#171717] text-white transition-colors group-hover:bg-[#c44a08]">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* =========================================================
   STANDARD ARTICLE CARD
========================================================= */

function ArticleCard({ post }: { post: Post }) {
  return (
    <article className="min-w-0">
      <Link
        href={`/blog/${post.slug}`}
        className="group focus-ring flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-white transition-colors hover:border-[#d5b397]"
      >
        {/* Article illustration */}

        <div className="relative aspect-[16/9] min-h-[200px] overflow-hidden">
          <ArticleArtwork category={post.category} />
        </div>

        {/* Article information */}

        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <Category value={post.category} />

          <h3 className="mt-3 text-xl font-semibold leading-[1.25] tracking-[-0.035em] text-foreground transition-colors group-hover:text-[#c44a08] sm:text-2xl">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
              {post.excerpt}
            </p>
          )}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <PostMeta post={post} />

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c44a08]">
                Read article

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* =========================================================
   MAIN BLOG LIST SECTION
========================================================= */

export function BlogListSection({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  /* Sort articles from newest to oldest */

  const sorted = [...posts].sort((a, b) =>
    (b.date || "").localeCompare(a.date || ""),
  );

  /* Automatically generate article categories */

  const categories = [
    ...new Set(
      sorted.map((post) => post.category || "Article"),
    ),
  ];

  const search = query.trim().toLowerCase();

  const filtering =
    category !== null || search.length > 0;

  /* Search and category filtering */

  const matches = sorted.filter(
    (post) =>
      (category === null ||
        (post.category || "Article") === category) &&
      (!search ||
        [
          post.title,
          post.excerpt,
          post.category || "Article",
        ].some((value) =>
          value?.toLowerCase().includes(search),
        )),
  );

  /* Automatically select the latest featured article */

  const featured = !filtering ? matches[0] : undefined;

  const articles = featured
    ? matches.slice(1)
    : matches;

  function clearFilters() {
    setCategory(null);
    setQuery("");
  }

  return (
    <section
      aria-label="Browse insights"
      className="bg-white pt-7 pb-20 sm:pt-9 sm:pb-24"
    >
      <div className="container-main">

        {/* =============================================
            CATEGORY FILTERS AND SEARCH
        ============================================== */}

        <div className="mb-7 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">

          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2"
          >
            {[null, ...categories].map((item) => (
              <button
                type="button"
                key={
                  item === null
                    ? "all"
                    : `category-${item}`
                }
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`
                  focus-ring min-h-11 cursor-pointer rounded-full
                  border px-4 text-sm font-medium transition-colors
                  ${category === item
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-border bg-white text-[#625e58] hover:border-[#c44a08] hover:text-[#c44a08]"
                  }
                `}
              >
                {item ?? "All articles"}
              </button>
            ))}
          </div>

          {/* Live search input */}

          <div className="flex min-h-12 w-full items-center gap-3 rounded-full border border-border bg-[#faf9f6] px-4 focus-within:border-[#c44a08] lg:max-w-[320px]">
            <Search
              size={18}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              type="search"
              aria-label="Search articles"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Search insights..."
              className="min-w-0 flex-1 bg-transparent py-2.5 !text-sm text-foreground outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none"
            />

            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="focus-ring grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:text-foreground"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Article count */}

        <p
          aria-live="polite"
          aria-atomic="true"
          className="mb-5 text-xs font-medium text-muted"
        >
          {matches.length}{" "}
          {matches.length === 1 ? "article" : "articles"}
          {filtering
            ? " found"
            : " in the knowledge hub"}
        </p>

        {/* =============================================
            FEATURED ARTICLE
        ============================================== */}

        {featured && (
          <FeaturedArticle post={featured} />
        )}

        {/* =============================================
            ARTICLE GRID
        ============================================== */}

        {articles.length > 0 && (
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 sm:mb-7">
              <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-tight tracking-[-0.05em] text-foreground">
                {filtering
                  ? "Search results"
                  : "More insights"}
              </h2>

              <p className="text-sm text-muted">
                Newest first
              </p>
            </div>

            <div
              className={`
                grid gap-5 sm:grid-cols-2
                ${articles.length > 2 ? "xl:grid-cols-3" : ""}
              `}
            >
              {articles.map((post) => (
                <ArticleCard
                  key={post.slug}
                  post={post}
                />
              ))}
            </div>
          </div>
        )}

        {/* =============================================
            EMPTY STATE
        ============================================== */}

        {matches.length === 0 && (
          <div className="rounded-[22px] border border-border bg-[#faf9f6] px-6 py-16 text-center">
            <Search
              size={30}
              className="mx-auto text-[#c44a08]"
              aria-hidden="true"
            />

            <h2 className="mt-4 text-2xl font-semibold tracking-tight">
              {filtering
                ? "No matching articles"
                : "No articles published yet"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              {filtering
                ? "Try another search term or select a different category."
                : "New field notes on ELV design, infrastructure and support will appear here."}
            </p>

            {filtering && (
              <button
                type="button"
                onClick={clearFilters}
                className="focus-ring mt-6 min-h-11 cursor-pointer rounded-full bg-[#171717] px-5 text-sm font-semibold text-white"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* =============================================
            CONSULTATION CTA
        ============================================== */}

        <aside className="mt-12 flex flex-col gap-6 rounded-[24px] border border-[#ebdacb] bg-[#fff5eb] p-6 sm:mt-16 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[650px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c44a08]">
              From insight to implementation
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
              Planning your next ELV project?
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              Discuss your infrastructure, security or
              maintenance requirements with our team.
            </p>
          </div>

          <Link
            href="/contact"
            className="focus-ring inline-flex min-h-12 w-fit shrink-0 items-center gap-3 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#c44a08]"
          >
            Talk to our team

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </aside>
      </div>
    </section>
  );
}