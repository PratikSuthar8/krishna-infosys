export type CookiePreferences = {
  necessary: true;
  preferences: boolean;
  functionality: boolean;
  analytics: boolean;
};

type ConsentRecord = {
  version: number;
  savedAt: string;
  preferences: CookiePreferences;
};

export const COOKIE_CONSENT_KEY = "ki_cookie_consent";
export const COOKIE_PREFS_KEY = "ki_cookie_prefs";

export const CONSENT_UPDATE_EVENT = "ki-cookie-update";
export const CONSENT_OPEN_EVENT = "ki-cookie-open";

const CONSENT_VERSION = 3;
const SESSION_DENIAL_KEY = "ki_cookie_session_denied";

export const defaultPreferences: CookiePreferences = {
  necessary: true,
  preferences: false,
  functionality: false,
  analytics: false,
};

let memoryDenied = false;

function normalizePreferences(
  value: unknown
): CookiePreferences | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const prefs = value as Partial<CookiePreferences>;

  if (
    prefs.necessary !== true ||
    typeof prefs.preferences !== "boolean" ||
    typeof prefs.functionality !== "boolean" ||
    typeof prefs.analytics !== "boolean"
  ) {
    return null;
  }

  return {
    necessary: true,
    preferences: prefs.preferences,
    functionality: prefs.functionality,
    analytics: prefs.analytics,
  };
}

function hasSessionDenial(): boolean {
  try {
    return (
      window.sessionStorage.getItem(
        SESSION_DENIAL_KEY
      ) === "1"
    );
  } catch {
    return false;
  }
}

function readStoredRecord(): ConsentRecord | null {
  const raw = window.localStorage.getItem(COOKIE_PREFS_KEY);

  if (!raw) return null;

  try {
    const record = JSON.parse(raw);

    if (
      !record ||
      record.version !== CONSENT_VERSION ||
      typeof record.savedAt !== "string" ||
      !Number.isFinite(Date.parse(record.savedAt))
    ) {
      return null;
    }

    const preferences = normalizePreferences(
      record.preferences
    );

    if (!preferences) return null;

    return {
      version: CONSENT_VERSION,
      savedAt: record.savedAt,
      preferences,
    };
  } catch {
    return null;
  }
}

function readRecord(): ConsentRecord | null {
  if (
    typeof window === "undefined" ||
    memoryDenied ||
    hasSessionDenial()
  ) {
    return null;
  }

  try {
    return readStoredRecord();
  } catch {
    return null;
  }
}

export function readConsent(): boolean {
  return readRecord() !== null;
}

export function readPreferences(): CookiePreferences {
  return {
    ...(readRecord()?.preferences ?? defaultPreferences),
  };
}

export function hasAnalyticsConsent(): boolean {
  return readRecord()?.preferences.analytics === true;
}

export function hasFunctionalityConsent(): boolean {
  return readRecord()?.preferences.functionality === true;
}

/**
 * Confirm denial will survive a reload before unloading
 * analytics scripts that have already executed.
 */
export function canReloadWithoutAnalytics(): boolean {
  if (typeof window === "undefined") return false;

  if (hasSessionDenial()) return true;

  try {
    return readStoredRecord()?.preferences.analytics !== true;
  } catch {
    return false;
  }
}

/**
 * Confirm functionality denial will survive a reload
 * before unloading an initialized third-party widget.
 */
export function canReloadWithoutFunctionality(): boolean {
  if (typeof window === "undefined") return false;

  if (hasSessionDenial()) return true;

  try {
    return readStoredRecord()?.preferences.functionality !== true;
  } catch {
    return false;
  }
}

export function saveConsent(
  prefs: CookiePreferences
): boolean {
  if (typeof window === "undefined") return false;

  const preferences =
    normalizePreferences(prefs) ??
    { ...defaultPreferences };

  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    savedAt: new Date().toISOString(),
    preferences,
  };

  let saved = false;

  try {
    window.localStorage.setItem(
      COOKIE_PREFS_KEY,
      JSON.stringify(record)
    );

    if (hasSessionDenial()) {
      window.sessionStorage.removeItem(
        SESSION_DENIAL_KEY
      );
    }

    memoryDenied = false;
    saved = true;
  } catch {
    // Fail closed if browser storage is unavailable.
    memoryDenied = true;

    try {
      window.localStorage.removeItem(COOKIE_PREFS_KEY);
    } catch {
      // Storage may be unavailable.
    }

    try {
      window.sessionStorage.setItem(
        SESSION_DENIAL_KEY,
        "1"
      );
    } catch {
      // Session storage may also be unavailable.
    }
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_UPDATE_EVENT, {
      detail: readPreferences(),
    })
  );

  return saved;
}

export function acceptAll(): CookiePreferences {
  saveConsent({
    necessary: true,
    preferences: true,
    functionality: true,
    analytics: true,
  });

  return readPreferences();
}

export function rejectNonEssential(): CookiePreferences {
  saveConsent({ ...defaultPreferences });

  return readPreferences();
}

export function openCookiePreferences() {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new Event(CONSENT_OPEN_EVENT)
  );
}

export function subscribeConsent(
  listener: () => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onStorage = (event: StorageEvent) => {
    if (
      event.key === COOKIE_PREFS_KEY ||
      event.key === COOKIE_CONSENT_KEY ||
      event.key === null
    ) {
      listener();
    }
  };

  window.addEventListener(
    CONSENT_UPDATE_EVENT,
    listener
  );

  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", listener);

  return () => {
    window.removeEventListener(
      CONSENT_UPDATE_EVENT,
      listener
    );

    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", listener);
  };
}
