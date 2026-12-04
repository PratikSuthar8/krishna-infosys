import { hasAnalyticsConsent } from "@/lib/cookies";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

const EVENTS = [
  "submit_brief",
  "click_phone",
  "click_email",
  "click_whatsapp",
  "amc_enquiry",
  "service_enquiry",
  "blog_enquiry",
  "career_apply",
  "click_directions",
] as const;

export type AnalyticsEvent = (typeof EVENTS)[number];

const LOCATIONS = [
  "content",
  "navbar",
  "footer",
  "fab",
  "contact_form",
  "amc_cta",
  "service_domain",
  "blog_cta",
  "career_apply",
] as const;

export type AnalyticsLocation = (typeof LOCATIONS)[number];

const INTERESTS = [
  "security_access",
  "communication",
  "audio_visual",
  "networking_data",
  "automation_safety",
  "amc_support",
  "general",
] as const;

export type AnalyticsInterest = (typeof INTERESTS)[number];

type EventOptions = {
  location?: AnalyticsLocation;
  interest?: AnalyticsInterest;
};

const publicRoutes = new Set([
  "/",
  "/about",
  "/solutions",
  "/services/cctv-installation",
  "/services/fire-alarm-systems",
  "/services/access-control-systems",
  "/services/structured-cabling",
  "/solutions/security-access",
  "/solutions/communication",
  "/solutions/audio-visual",
  "/solutions/networking-data",
  "/solutions/automation-safety",
  "/industries",
  "/projects",
  "/amc-support",
  "/contact",
  "/careers",
  "/careers/project-manager",
  "/careers/sales-executive",
  "/careers/senior-engineer",
  "/careers/technician",
  "/careers/accounts-executive",
  "/blog",
  "/blog/elv-design-before-devices",
  "/blog/amc-that-actually-reduces-downtime",
  "/blog/structured-cabling-for-mixed-elv-loads",
  "/privacy",
  "/terms",
  "/cookies",
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];

    clarity?: ((...args: unknown[]) => void) & {
      q?: unknown[];
    };
  }
}

function getSourcePage(): string | null {
  const pathname =
    window.location.pathname.replace(/\/+$/, "") || "/";

  return publicRoutes.has(pathname) ? pathname : null;
}

function getSafeReferrer(): string {
  if (!document.referrer) return "";

  try {
    const url = new URL(document.referrer);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.origin
      : "";
  } catch {
    return "";
  }
}

export function getBriefInterest(
  value: string
): AnalyticsInterest | undefined {
  switch (value) {
    case "Security & Access":
      return "security_access";

    case "Communication":
      return "communication";

    case "Audio Visual":
      return "audio_visual";

    case "Networking & Data":
      return "networking_data";

    case "Automation & Safety":
      return "automation_safety";

    case "AMC & Support":
      return "amc_support";

    case "General enquiry":
      return "general";

    default:
      return undefined;
  }
}

export function trackEvent(
  name: AnalyticsEvent,
  options: EventOptions = {}
) {
  if (typeof window === "undefined") return;

  if (!hasAnalyticsConsent()) return;

  if (!GA_ID || typeof window.gtag !== "function") {
    return;
  }

  if (!EVENTS.includes(name)) return;

  const sourcePage = getSourcePage();

  if (!sourcePage) return;

  const location =
    options.location && LOCATIONS.includes(options.location)
      ? options.location
      : "content";

  const params: Record<string, string> = {
    send_to: GA_ID,
    source_page: sourcePage,
    location,
    page_location: window.location.origin + sourcePage,
    page_referrer: getSafeReferrer(),
  };

  if (
    name === "submit_brief" &&
    options.interest &&
    INTERESTS.includes(options.interest)
  ) {
    params.interest = options.interest;
  }

  try {
    window.gtag("event", name, params);
  } catch {
    // Analytics must never interrupt website functionality.
  }
}
