"use client";

import { useEffect } from "react";
import { installConversionTracking } from "@/lib/conversion-tracking";
import {
  canReloadWithoutAnalytics,
  hasAnalyticsConsent,
  subscribeConsent,
} from "@/lib/cookies";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
const CLARITY_ID =
  process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "";

const GA_SCRIPT_ID = "ki-google-analytics";
const CLARITY_SCRIPT_ID = "ki-microsoft-clarity";

const deniedGoogleConsent = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function disableGoogleAnalytics(disabled: boolean) {
  if (!GA_ID) return;

  Object.assign(window, {
    [`ga-disable-${GA_ID}`]: disabled,
  });
}

function loadScript(id: string, src: string) {
  if (document.getElementById(id)) return;

  const script = document.createElement("script");

  script.id = id;
  script.src = src;
  script.async = true;

  document.head.appendChild(script);
}

function initializeGoogleAnalytics() {
  if (!GA_ID || document.getElementById(GA_SCRIPT_ID)) {
    return;
  }

  disableGoogleAnalytics(false);

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- Preserve the Google tag command queue format.
    window.dataLayer?.push(arguments);
  };

  window.gtag("consent", "default", deniedGoogleConsent);

  window.gtag("consent", "update", {
    ...deniedGoogleConsent,
    analytics_storage: "granted",
  });

  window.gtag("js", new Date());

  window.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  loadScript(
    GA_SCRIPT_ID,
    "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(GA_ID)
  );
}

function initializeClarity() {
  if (
    !CLARITY_ID ||
    document.getElementById(CLARITY_SCRIPT_ID)
  ) {
    return;
  }

  if (!window.clarity) {
    const queue: unknown[] = [];

    window.clarity = Object.assign(
      function () {
        // eslint-disable-next-line prefer-rest-params -- Preserve the Clarity command queue format.
        queue.push(arguments);
      },
      { q: queue }
    );
  }

  window.clarity("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: "granted",
  });

  loadScript(
    CLARITY_SCRIPT_ID,
    "https://www.clarity.ms/tag/" +
      encodeURIComponent(CLARITY_ID)
  );
}

/**
 * Remove accessible first-party analytics cookies.
 * Browser restrictions may prevent deleting third-party
 * cookies or cookies created under inaccessible paths.
 */
function clearAnalyticsCookies() {
  try {
    const names = document.cookie
      .split(";")
      .map((item) => item.trim().split("=")[0])
      .filter((name) =>
        /^(?:_ga(?:_.+)?|_gid|_gat(?:_.+)?|_clck|_clsk)$/.test(name)
      );

    const hostname = window.location.hostname;
    const domains = new Set(["", hostname]);

    if (
      hostname === "krishnainfosys.com" ||
      hostname.endsWith(".krishnainfosys.com")
    ) {
      domains.add("krishnainfosys.com");
      domains.add(".krishnainfosys.com");
    }

    for (const name of names) {
      for (const domain of domains) {
        document.cookie =
          `${name}=; Max-Age=0; ` +
          "Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/" +
          (domain ? `; Domain=${domain}` : "");
      }
    }
  } catch {
    // Cookie access may be restricted by the browser.
  }
}

let reloading = false;

function synchronizeAnalytics() {
  if (reloading) return;

  if (hasAnalyticsConsent()) {
    initializeGoogleAnalytics();
    initializeClarity();
    return;
  }

  const googleStarted = Boolean(
    document.getElementById(GA_SCRIPT_ID)
  );

  const clarityStarted = Boolean(
    document.getElementById(CLARITY_SCRIPT_ID)
  );

  // Google's explicit collection opt-out.
  disableGoogleAnalytics(true);

  if (googleStarted) {
    try {
      window.gtag?.(
        "consent",
        "update",
        deniedGoogleConsent
      );
    } catch {
      // Continue with withdrawal.
    }
  }

  if (clarityStarted) {
    try {
      window.clarity?.("consentv2", {
        ad_Storage: "denied",
        analytics_Storage: "denied",
      });
    } catch {
      // Continue with withdrawal.
    }
  }

  clearAnalyticsCookies();

  // Unmounting a React component does not unload a script
  // that has already executed. Reload the denied page.
  if (googleStarted || clarityStarted) {
    if (canReloadWithoutAnalytics()) {
      reloading = true;
      window.location.reload();
    } else {
      console.warn(
        "Cookie withdrawal could not be persisted. " +
        "Clear this site's stored data before revisiting."
      );
    }
  }
}

export function SiteAnalytics() {
  useEffect(() => {
    const unsubscribe = subscribeConsent(
      synchronizeAnalytics
    );

    synchronizeAnalytics();

    const removeConversionTracking =
      installConversionTracking();

    return () => {
      removeConversionTracking();
      unsubscribe();
    };
  }, []);

  return null;
}
