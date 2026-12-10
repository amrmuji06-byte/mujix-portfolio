import { useEffect, useState } from "react";

// Cycles through `items` on an interval; returns the current index.
export function useRotatingText(items, intervalMs = 2600, paused = false) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused || items.length < 2) return undefined;
    const id = setInterval(
      () => setIndex((current) => (current + 1) % items.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [items.length, intervalMs, paused]);

  return index;
}
