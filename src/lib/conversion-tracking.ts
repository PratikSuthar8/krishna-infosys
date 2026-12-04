import {
  trackEvent,
  type AnalyticsEvent,
  type AnalyticsLocation,
} from "@/lib/analytics";

import { hasAnalyticsConsent } from "@/lib/cookies";
import { contact } from "@/lib/contact";

type Conversion = {
  event: AnalyticsEvent;
  location: AnalyticsLocation;
};

const businessEmails = new Set<string>(
  Object.values(contact.email)
);

function getLocation(
  anchor: HTMLAnchorElement
): AnalyticsLocation {
  if (anchor.dataset.analyticsLocation === "fab") {
    return "fab";
  }

  if (anchor.closest("footer")) {
    return "footer";
  }

  if (anchor.closest("header, nav")) {
    return "navbar";
  }

  if (anchor.closest("#contact-form")) {
    return "contact_form";
  }

  return "content";
}

function getExplicitConversion(
  anchor: HTMLAnchorElement
): Conversion | null {
  switch (anchor.dataset.analyticsEvent) {
    case "amc_enquiry":
      return {
        event: "amc_enquiry",
        location: "amc_cta",
      };

    case "service_enquiry":
      return {
        event: "service_enquiry",
        location: "service_domain",
      };

    case "blog_enquiry":
      return {
        event: "blog_enquiry",
        location: "blog_cta",
      };

    case "career_apply":
      return {
        event: "career_apply",
        location: "career_apply",
      };

    default:
      return null;
  }
}

function isWhatsAppLink(url: URL): boolean {
  if (url.protocol !== "https:") return false;

  const host = url.hostname.toLowerCase();

  return (
    host === "wa.me" ||
    (
      (
        host === "api.whatsapp.com" ||
        host === "web.whatsapp.com"
      ) &&
      url.pathname === "/send"
    )
  );
}

function isDirectionsLink(url: URL): boolean {
  if (url.protocol !== "https:") return false;

  const host = url.hostname.toLowerCase();

  return (
    host === "maps.app.goo.gl" ||
    host === "maps.google.com" ||
    (
      host === "goo.gl" &&
      url.pathname.startsWith("/maps/")
    ) ||
    (
      (
        host === "www.google.com" ||
        host === "google.com" ||
        host === "www.google.co.in" ||
        host === "google.co.in"
      ) &&
      (
        url.pathname === "/maps" ||
        url.pathname.startsWith("/maps/")
      )
    )
  );
}

function getConversion(
  anchor: HTMLAnchorElement
): Conversion | null {
  // Explicit CTA classifications take precedence
  // over generic contact link classifications.
  const explicit = getExplicitConversion(anchor);

  if (explicit) return explicit;

  const href = anchor.getAttribute("href");

  if (!href) return null;

  let url: URL;

  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }

  const location = getLocation(anchor);

  if (
    url.protocol === "tel:" &&
    url.pathname.replace(/[^\d+]/g, "") === contact.phone.raw
  ) {
    return { event: "click_phone", location };
  }

  if (
    url.protocol === "mailto:" &&
    businessEmails.has(url.pathname.toLowerCase())
  ) {
    return { event: "click_email", location };
  }

  // Restrict other link measurements to website content
  // and explicitly identified floating controls.
  const inSiteContent = Boolean(
    anchor.closest("main, header, nav, footer")
  );

  if (!inSiteContent && location !== "fab") {
    return null;
  }

  if (isWhatsAppLink(url)) {
    return { event: "click_whatsapp", location };
  }

  if (isDirectionsLink(url)) {
    return { event: "click_directions", location };
  }

  return null;
}

function handleLinkActivation(event: MouseEvent) {
  if (!event.isTrusted || event.defaultPrevented) return;

  // Primary click, keyboard activation and middle click.
  if (
    event.type === "auxclick"
      ? event.button !== 1
      : event.button !== 0
  ) {
    return;
  }

  if (!hasAnalyticsConsent()) return;

  if (!(event.target instanceof Element)) return;

  const anchor = event.target.closest("a[href]");

  if (!(anchor instanceof HTMLAnchorElement)) {
    return;
  }

  const conversion = getConversion(anchor);

  if (!conversion) return;

  trackEvent(conversion.event, {
    location: conversion.location,
  });
}

export function installConversionTracking(): () => void {
  document.addEventListener(
    "click",
    handleLinkActivation,
    true
  );

  document.addEventListener(
    "auxclick",
    handleLinkActivation,
    true
  );

  return () => {
    document.removeEventListener(
      "click",
      handleLinkActivation,
      true
    );

    document.removeEventListener(
      "auxclick",
      handleLinkActivation,
      true
    );
  };
}
