export const REDUCED_MOTION_QUERY =
  "(prefers-reduced-motion: reduce)";

export const STANDARD_MOTION_QUERY =
  "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(
    REDUCED_MOTION_QUERY
  ).matches;
}

export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion()
    ? "auto"
    : "smooth";
}

export function startMotionAwareInterval(
  callback: () => void,
  delay: number
): () => void {
  const preference = window.matchMedia(
    REDUCED_MOTION_QUERY
  );

  let interval: number | undefined;

  const stop = () => {
    if (interval !== undefined) {
      window.clearInterval(interval);
      interval = undefined;
    }
  };

  const synchronize = () => {
    stop();

    if (preference.matches || document.hidden) {
      return;
    }

    interval = window.setInterval(() => {
      if (!preference.matches && !document.hidden) {
        callback();
      }
    }, delay);
  };

  preference.addEventListener("change", synchronize);

  document.addEventListener(
    "visibilitychange",
    synchronize
  );

  synchronize();

  return () => {
    stop();

    preference.removeEventListener(
      "change",
      synchronize
    );

    document.removeEventListener(
      "visibilitychange",
      synchronize
    );
  };
}
