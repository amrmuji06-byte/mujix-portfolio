import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

const sectionIds = ["home", ...nav.map((item) => item.href.slice(1))];

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ x: 0, visible: false });
  const menuButtonRef = useRef(null);
  const navRef = useRef(null);
  const activeId = useScrollSpy(sectionIds);

  const brandStart = site.brand.slice(0, -1);
  const brandEnd = site.brand.slice(-1);

  const isActive = (href) => href === `#${activeId}`;

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Slide one fixed-width indicator between links; width is never animated.
  useLayoutEffect(() => {
    const measure = () => {
      const list = navRef.current;
      const active = list?.querySelector('[aria-current="location"]');

      if (!list || !active) {
        setIndicator((current) =>
          current.visible ? { ...current, visible: false } : current,
        );
        return;
      }

      const listRect = list.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      setIndicator({
        x: rect.left - listRect.left + rect.width / 2 - 9,
        visible: true,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure).catch(() => {});

    return () => window.removeEventListener("resize", measure);
  }, [activeId]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      onKeyDown={handleKeyDown}
      className="site-header sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur"
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex min-h-11 items-center font-display text-xl font-extrabold tracking-tight"
        >
          {brandStart}
          <span className="text-accent">{brandEnd}</span>
          <span className="sr-only"> — {site.name}, back to top</span>
        </a>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden lg:block"
        >
          <ul className="flex items-center gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive(item.href) ? "location" : undefined}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <span
            aria-hidden="true"
            className="nav-indicator"
            data-visible={indicator.visible ? "true" : "false"}
            style={{ transform: `translateX(${indicator.x}px)` }}
          />
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="border-t border-line bg-canvas lg:hidden"
      >
        <ul className="container-page flex flex-col py-2">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "location" : undefined}
                className={`block py-3 text-base font-medium ${
                  isActive(item.href) ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
