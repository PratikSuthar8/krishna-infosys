import { contact } from "@/lib/contact";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import type { PublicJob } from "@/lib/content";

const siteUrl = siteConfig.url;

/**
 * One linked graph for the whole site: Organization + LocalBusiness + WebSite.
 * Rendered once in app/layout.tsx. Other schemas reference these by @id.
 */
export function siteGraphSchema() {
  const lines = contact.address.operational.lines;
  const street = lines.slice(0, -1).join(", ");
  const orgId = `${siteUrl}/#organization`;
  const businessId = `${siteUrl}/#business`;
  const sameAs = [contact.social.instagram, contact.maps.href].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Krishna Infosys",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/icon.png`,
          width: 512,
          height: 512,
        },
        description:
          "ISO 9001:2015 ELV systems integrator in Ahmedabad: CCTV, fire alarm, access control, EPABX, PA, AV, networking and automation — design, installation and AMC since 2001.",
        foundingDate: "2001",
        email: contact.email.general,
        telephone: contact.phone.raw,
        address: {
          "@type": "PostalAddress",
          streetAddress: street,
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380009",
          addressCountry: "IN",
        },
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
        name: "Krishna Infosys",
        parentOrganization: { "@id": orgId },
        description:
          "CCTV installation, fire alarm systems, access control, EPABX/intercom, PA systems, structured cabling and ELV AMC in Ahmedabad, Gujarat.",
        url: siteUrl,
        telephone: contact.phone.raw,
        email: contact.email.general,
        image: `${siteUrl}/og-default.png`,
        logo: `${siteUrl}/icon.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: street,
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380009",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          // approximate Navrangpura; refine to the exact pin from Google Business Profile
          latitude: 23.033863,
          longitude: 72.558563,
        },
        hasMap: contact.maps.href,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "10:30",
            closes: "18:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "10:30",
            closes: "17:30",
          },
        ],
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
        priceRange: "₹₹",
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Krishna Infosys",
        alternateName: ["Krishna Infosys Ahmedabad", "krishnainfosys.com"],
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

function isValidJobDate(value?: string): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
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
  if (job.status !== "open" || !isValidJobDate(job.datePosted)) {
    return null;
  }

  // Compare calendar dates using Indian Standard Time.
  const today = new Date(Date.now() + 330 * 60_000)
    .toISOString()
    .slice(0, 10);

  if (job.datePosted > today) {
    return null;
  }

  const validThrough = job.validThrough;

  if (validThrough !== undefined) {
    if (
      !isValidJobDate(validThrough) ||
      validThrough < job.datePosted ||
      validThrough < today
    ) {
      return null;
    }
  }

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
      name: "Krishna Infosys",
      sameAs: siteUrl,
      logo: absoluteUrl("/icon.png"),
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

export function articleSchema(post: {
  title: string;
  description: string;
  date?: string;
  updated?: string;
  author?: string;
  image?: string;
  slug: string;
}) {
  const image = absoluteUrl(post.image || siteConfig.ogImage);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [image],
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: post.author
      ? { "@type": "Person", name: post.author, worksFor: { "@id": `${siteUrl}/#organization` } }
      : { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Krishna Infosys" },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    inLanguage: "en-IN",
  };
}


export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    provider: {
      "@type": "LocalBusiness",
      name: "Krishna Infosys",
      "@id": `${siteUrl}/#business`,
    },
    areaServed: {
      "@type": "City",
      name: opts.areaServed || "Ahmedabad",
    },
    url: absoluteUrl(opts.path),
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
