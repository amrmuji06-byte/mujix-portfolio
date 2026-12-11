import { useEffect, useRef } from "react";

/**
 * Pointer-driven 3D tilt for project cards. Only transform and a shadow
 * layer's opacity change, and only on devices with a fine pointer.
 */
function TiltCard({ className = "", children }) {
  const cardRef = useRef(null);
  const finePointer = useRef(false);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      finePointer.current = media.matches;
    };
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  const reset = () => {
    const card = cardRef.current;
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  const handlePointerMove = (event) => {
    if (!finePointer.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
    card.classList.add("is-tilting");
  };

  return (
    <div className="tilt-wrap">
      <span aria-hidden="true" className="tilt-shadow" />
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        onBlur={reset}
        className={`tilt-card ${className}`}
      >
        {children}
      </article>
    </div>
  );
}

export default TiltCard;
