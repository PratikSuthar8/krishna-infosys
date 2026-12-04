import { hasAnalyticsConsent } from "@/lib/cookies";

export type AnalyticsEvent =
  | "submit_brief"
  | "click_phone"
  | "click_email"
  | "click_whatsapp";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];

    clarity?: ((...args: unknown[]) => void) & {
      q?: unknown[];
    };
  }
}

export function trackEvent(
  name: AnalyticsEvent,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;

  if (!hasAnalyticsConsent()) return;

  if (!process.env.NEXT_PUBLIC_GA_ID?.trim()) return;

  try {
    window.gtag?.("event", name, params || {});
  } catch {
    // Analytics must never interrupt website functionality.
  }
}
