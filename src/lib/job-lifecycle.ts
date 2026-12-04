export type VacancyStatus = "open" | "closed" | "draft";

export type VacancyState =
  | "open"
  | "legacy"
  | "closed"
  | "expired"
  | "draft"
  | "scheduled"
  | "invalid";

type VacancyLifecycle = {
  status?: unknown;
  datePosted?: string;
  validThrough?: string;
};

/**
 * Returns the current calendar date in Indian Standard Time.
 */
export function getJobCalendarDate(now = new Date()): string {
  return new Date(now.getTime() + 330 * 60_000)
    .toISOString()
    .slice(0, 10);
}

/**
 * Validates real calendar dates in YYYY-MM-DD format.
 */
export function isValidJobDate(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

/**
 * Resolves the publication state of a vacancy.
 *
 * Legacy records remain visible for backward compatibility.
 * They are not eligible for JobPosting structured data.
 *
 * Expiry dates are inclusive through the end of the day in IST.
 */
export function getVacancyState(
  job: VacancyLifecycle,
  today = getJobCalendarDate(),
): VacancyState {
  const { status, datePosted, validThrough } = job;

  if (status === "draft") {
    return "draft";
  }

  if (
    status !== undefined &&
    status !== "open" &&
    status !== "closed"
  ) {
    return "invalid";
  }

  if (
    datePosted !== undefined &&
    !isValidJobDate(datePosted)
  ) {
    return "invalid";
  }

  if (
    validThrough !== undefined &&
    !isValidJobDate(validThrough)
  ) {
    return "invalid";
  }

  if (
    datePosted &&
    validThrough &&
    validThrough < datePosted
  ) {
    return "invalid";
  }

  if (datePosted && datePosted > today) {
    return "scheduled";
  }

  if (status === "closed") {
    return "closed";
  }

  if (validThrough && validThrough < today) {
    return "expired";
  }

  return status === "open" ? "open" : "legacy";
}

export function isListedVacancyState(
  state: VacancyState,
): boolean {
  return state === "open" || state === "legacy";
}

export function isArchivedVacancyState(
  state: VacancyState,
): boolean {
  return state === "closed" || state === "expired";
}

export function isPublicVacancyState(
  state: VacancyState,
): boolean {
  return (
    isListedVacancyState(state) ||
    isArchivedVacancyState(state)
  );
}
