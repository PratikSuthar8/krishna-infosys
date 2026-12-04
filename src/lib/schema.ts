import { contact } from "@/lib/contact";
import { domains as serviceDomains, type DomainId } from "@/data/domains";
import { solutionOverview } from "@/data/solution-overview";
import { amcCoverageModules } from "@/data/amc-coverage";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import type { PublicJob, PublicPost } from "@/lib/content";
import {
  getArticleMetrics,
  validateArticleDates,
} from "@/lib/article-content";
import {
  getVacancyState,
  isValidJobDate,
} from "@/lib/job-lifecycle";

const siteUrl = siteConfig.url;
const businessLogo = absoluteUrl("/brand/logo.png");

/**
 * One linked graph for the whole site: Organization + LocalBusiness + WebSite.
 * Rendered once in app/layout.tsx. Other schemas reference these by @id.
 */
export function siteGraphSchema() {
  const office = contact.address.operational;
  const orgId = `${siteUrl}/#organization`;
  const businessId = `${siteUrl}/#business`;
  const sameAs = [contact.social.instagram].filter(Boolean);

  const address = {
    "@type": "PostalAddress",
    streetAddress: office.lines.slice(0, -1).join(", "),
    addressLocality: office.locality,
    addressRegion: office.region,
    postalCode: office.postalCode,
    addressCountry: office.country,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteUrl,
        logo: businessLogo,
        description:
          "ISO 9001:2015 ELV systems integrator in Ahmedabad: CCTV, fire alarm, access control, EPABX, PA, AV, networking and automation — design, installation and AMC since 2001.",
        foundingDate: "2001",
        email: contact.email.general,
        telephone: contact.phone.raw,
        address,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: contact.phone.raw,
            email: contact.email.sales,
            areaServed: "IN",
            availableLanguage: ["en", "gu", "hi"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: `+${contact.whatsapp.raw}`,
            email: contact.email.support,
            areaServed: "IN",
            availableLanguage: ["en", "gu", "hi"],
          },
        ],
        sameAs,
      },
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: siteConfig.name,
        parentOrganization: { "@id": orgId },
        description:
          "CCTV installation, fire alarm systems, access control, EPABX/intercom, PA systems, structured cabling and ELV AMC in Ahmedabad, Gujarat.",
        url: siteUrl,
        telephone: contact.phone.raw,
        email: contact.email.general,
        logo: businessLogo,
        address,
        openingHoursSpecification: contact.hours.schedule.map((period) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [...period.dayOfWeek],
          opens: period.opens,
          closes: period.closes,
        })),
        areaServed: [
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "City", name: "Gandhinagar" },
          { "@type": "State", name: "Gujarat" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "CCTV installation",
          "IP surveillance",
          "Fire alarm systems",
          "Access control systems",
          "EPABX and intercom",
          "Public address systems",
          "Video conferencing",
          "Structured cabling",
          "Boom barriers and gate automation",
          "Home automation",
          "ELV annual maintenance contracts",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.name,
        alternateName: ["Krishna Infosys Ahmedabad", "krishnainfosys.com"],
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

function escapeJobHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jobDescriptionHtml(job: PublicJob): string {
  const paragraphs = job.description
    .filter((text) => text.trim())
    .map((text) => `<p>${escapeJobHtml(text)}</p>`)
    .join("");

  const list = (items: string[]) =>
    `<ul>${items
      .filter((text) => text.trim())
      .map((text) => `<li>${escapeJobHtml(text)}</li>`)
      .join("")}</ul>`;

  return [
    paragraphs,
    "<p><strong>Responsibilities</strong></p>",
    list(job.responsibilities),
    "<p><strong>Requirements</strong></p>",
    list(job.requirements),
    `<p>Employment type: ${escapeJobHtml(job.type)}</p>`,
    `<p>Experience: ${escapeJobHtml(job.experience)}</p>`,
    `<p>Location: ${escapeJobHtml(job.location)}</p>`,
  ].join("");
}

export function jobPostingSchema(job: PublicJob) {
  // Only explicitly confirmed open vacancies qualify for markup.
  if (
    getVacancyState(job) !== "open" ||
    !isValidJobDate(job.datePosted)
  ) {
    return null;
  }

  const validThrough = job.validThrough;

  const employmentTypes: Record<string, string> = {
    "full-time": "FULL_TIME",
    "part-time": "PART_TIME",
    "contract": "CONTRACTOR",
    "temporary": "TEMPORARY",
    "internship": "INTERN",
  };

  const employmentType = employmentTypes[job.type.trim().toLowerCase()];

  // Current vacancy data establishes Ahmedabad as the work location,
  // but does not establish an exact worksite for every position.
  const locality = job.location.split("·")[0].trim();
  if (locality !== "Ahmedabad") {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.role,
    description: jobDescriptionHtml(job),
    identifier: {
      "@type": "PropertyValue",
      name: siteConfig.name,
      value: job.slug,
    },
    datePosted: job.datePosted,
    ...(validThrough
      ? { validThrough: `${validThrough}T23:59:59+05:30` }
      : {}),
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.name,
      sameAs: siteUrl,
      logo: businessLogo,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: locality,
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    },
    ...(employmentType ? { employmentType } : {}),
    ...(job.experience
      ? {
          experienceRequirements: {
            "@type": "OccupationalExperienceRequirements",
            description: job.experience,
          },
        }
      : {}),
    url: absoluteUrl(`/careers/${job.slug}`),
  };
}

export function articleSchema(post: PublicPost) {
  validateArticleDates(post);

  const url = absoluteUrl(`/blog/${post.slug}`);
  const metrics = getArticleMetrics(post.body);
  const authorName = post.author?.trim();
  const image = post.image?.trim();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    headline: post.title,
    description: post.excerpt || post.title,
    ...(image ? { image: [absoluteUrl(image)] } : {}),
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    ...(post.category ? { articleSection: post.category } : {}),
    ...(metrics.wordCount ? { wordCount: metrics.wordCount } : {}),
    ...(metrics.duration ? { timeRequired: metrics.duration } : {}),
    author: authorName
      ? {
          "@type": "Person",
          name: authorName,
        }
      : {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: siteConfig.name,
          url: siteUrl,
        },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "en-IN",
  };
}


const serviceTypes = {
  "/solutions/security-access":
    "Security and access control systems integration",
  "/solutions/communication":
    "Communication systems integration",
  "/solutions/audio-visual":
    "Audio-visual systems integration",
  "/solutions/networking-data":
    "Structured cabling and network infrastructure",
  "/solutions/automation-safety":
    "Fire alarm and building automation systems integration",
  "/amc-support":
    "ELV systems maintenance and technical support",
} as const;

type ServicePath = keyof typeof serviceTypes;

const serviceDomainIds = {
  "/solutions/security-access": "security-access",
  "/solutions/communication": "communication",
  "/solutions/audio-visual": "audio-visual",
  "/solutions/networking-data": "networking-data",
  "/solutions/automation-safety": "automation-safety",
} as const satisfies Record<Exclude<ServicePath, "/amc-support">, DomainId>;

function getServiceCapabilities(path: ServicePath) {
  if (path === "/amc-support") {
    return amcCoverageModules.map((item) => ({
      name: item.title,
      description: item.detail,
      url: absoluteUrl("/amc-support") + "#coverage",
    }));
  }

  const domain = serviceDomains[serviceDomainIds[path]];
  const url = absoluteUrl(path);

  return domain.capabilities.map((item) => ({
    name: item.title,
    description: item.summary,
    url: `${url}#${item.id}`,
  }));
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: ServicePath;
  areaServed?: string;
}) {
  const url = absoluteUrl(opts.path);
  const capabilities = getServiceCapabilities(opts.path);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: serviceTypes[opts.path],
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      "@id": `${siteUrl}/#business`,
    },
    areaServed: {
      "@type": "City",
      name: opts.areaServed || contact.address.operational.locality,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${url}#service-catalog`,
      name: `${opts.name} — capabilities`,
      url: `${url}#${opts.path === "/amc-support" ? "coverage" : "capabilities"}`,
      itemListElement: capabilities.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.description,
          url: item.url,
          provider: {
            "@id": `${siteUrl}/#business`,
          },
        },
      })),
    },
    url,
  };
}

export function solutionsOverviewSchema() {
  const url = absoluteUrl("/solutions");

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#domain-list`,
    name: "ELV solution domains",
    numberOfItems: solutionOverview.length,
    itemListElement: solutionOverview.map((domain, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: domain.title,
      url: `${url}#${domain.id}`,
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
