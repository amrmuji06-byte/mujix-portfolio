const SESSION_KEY = "mujix-splash-seen";

/**
 * The splash shows once per session, and never for reduced-motion users.
 * Read before the first render so the hero can start immediately otherwise.
 */
export function shouldShowSplash() {
  if (typeof window === "undefined" || !window.matchMedia) return false;

  try {
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") return false;
  } catch {
    /* storage unavailable: fall through and show it */
  }

  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const SPLASH_SESSION_KEY = SESSION_KEY;
