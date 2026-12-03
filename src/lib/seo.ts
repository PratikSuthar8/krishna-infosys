function normalizeSiteUrl(value: string): string {
  const url = new URL(value);

  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be a valid HTTP or HTTPS origin."
    );
  }

  return url.origin;
}

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://www.krishnainfosys.com";

export const siteConfig = {
  name: "Krishna Infosys",
  legalName: "Krishna Infosys",
  tagline: "CCTV, Fire Alarm & ELV Systems in Ahmedabad",
  description:
    "CCTV, access control, fire alarm, EPABX, networking and automation systems in Ahmedabad. Design, installation, commissioning and AMC from Krishna Infosys.",
  url: normalizeSiteUrl(configuredSiteUrl),
  ogImage: "/og-default.png",
  locale: "en_IN",
  phone: "+917940304848",
  email: "info@krishnainfosys.com",
  address: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "IN",
  },
  twitter: "",
};

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  const base = siteConfig.url;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

/** Append brand only if not already in the title */
export function withBrand(title: string) {
  const brand = siteConfig.name;
  if (title.toLowerCase().includes(brand.toLowerCase())) return title;
  return title + " | " + brand;
}

export function buildMetadata(page: PageSeo) {
  const title = withBrand(page.title);
  const description = page.description;
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.image ?? siteConfig.ogImage);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: page.type ?? "website",
      ...(page.type === "article"
        ? { publishedTime: page.publishedTime, modifiedTime: page.modifiedTime }
        : {}),
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
      ...(siteConfig.twitter ? { creator: siteConfig.twitter } : {}),
    },
    robots: page.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
