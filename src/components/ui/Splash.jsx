import { useEffect, useRef } from "react";
import { SPLASH_SESSION_KEY } from "../../hooks/useSplash";

const LETTERS = ["M", "U", "J", "I", "X"];

/**
 * One-per-session wordmark overlay. The page is already rendered underneath;
 * this only covers it for ~1.6s. aria-hidden keeps it out of the accessibility
 * tree, and focus returns to <main> when it leaves.
 */
function Splash({ onExitStart, onDone }) {
  const overlayRef = useRef(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return undefined;

    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      /* storage unavailable: the splash may repeat this session */
    }

    document.documentElement.classList.add("splash-lock");

    let skipTimer = 0;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      document.documentElement.classList.remove("splash-lock");

      // Only take focus if the user has not already moved it.
      if (
        !document.activeElement ||
        document.activeElement === document.body
      ) {
        document
          .getElementById("main")
          ?.focus({ preventScroll: true });
      }

      onDone();
    };

    // The page underneath starts its entrance as the overlay slides up, so the
    // hero is already rising while the splash clears.
    const startExit = () => {
      if (finishedRef.current) return;
      overlay.classList.add("is-exiting");
      onExitStart();
    };

    const exitTimer = window.setTimeout(startExit, 1150);
    const doneTimer = window.setTimeout(finish, 1530);

    const skip = () => {
      if (finishedRef.current) return;
      startExit();
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      skipTimer = window.setTimeout(finish, 380);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") skip();
    };

    overlay.addEventListener("click", skip);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(skipTimer);
      overlay.removeEventListener("click", skip);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("splash-lock");
    };
  }, [onDone, onExitStart]);

  return (
    <div ref={overlayRef} className="splash" aria-hidden="true">
      <div className="splash-inner">
        <div className="splash-word">
          {LETTERS.map((letter, index) => (
            <span
              key={letter}
              className="splash-letter"
              style={{ "--i": index }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="splash-line">
          <span />
        </div>
      </div>
    </div>
  );
}

export default Splash;
