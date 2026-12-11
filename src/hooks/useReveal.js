import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal], [data-line]";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Reveals every [data-reveal] / [data-line] element once, when it enters the
 * viewport. Content is visible by default unless <html> has `.js-enabled`, so a
 * failed module or a no-JS visit never leaves the page blank.
 */
export function useReveal(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof document === "undefined") return undefined;

    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    if (!nodes.length) {
      root.classList.add("reveal-ready");
      return undefined;
    }

    const reduced =
      window.matchMedia?.(REDUCED_QUERY)?.matches ?? false;

    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      root.classList.add("reveal-ready");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          node.classList.add("is-revealing", "is-revealed");
          window.setTimeout(() => node.classList.remove("is-revealing"), 1000);
          // Reveal once; stop watching this element.
          observer.unobserve(node);
        });
      },
      // Positive bottom margin fires the reveal just before the element is seen.
      { threshold: 0.15, rootMargin: "0px 0px 12% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    // Tells the inline failsafe in index.html that the observer is running, so
    // it must not force the rest of the page visible.
    root.classList.add("reveal-ready");
    return () => observer.disconnect();
  }, [enabled]);
}

/**
 * Pauses the two ambient loops when the tab is hidden or their element leaves
 * the viewport, so nothing animates off-screen.
 */
export function useAmbientPause(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof document === "undefined") return undefined;

    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll("[data-ambient]"));

    const syncTab = () => root.classList.toggle("tab-hidden", document.hidden);
    syncTab();
    document.addEventListener("visibilitychange", syncTab);

    if (!("IntersectionObserver" in window) || !nodes.length) {
      nodes.forEach((node) => node.classList.add("is-ambient-visible"));
      return () => {
        document.removeEventListener("visibilitychange", syncTab);
        root.classList.remove("tab-hidden");
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-ambient-visible",
            entry.isIntersecting,
          );
        });
      },
      { threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTab);
      root.classList.remove("tab-hidden");
      nodes.forEach((node) => node.classList.remove("is-ambient-visible"));
    };
  }, [enabled]);
}
