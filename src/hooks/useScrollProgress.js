import { useEffect } from "react";

/**
 * Writes a 0–1 scroll value to the element as `--scroll-progress`. The bar is
 * animated with scaleX, so reading scroll never triggers layout.
 */
export function useScrollProgress(ref) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      node.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}
