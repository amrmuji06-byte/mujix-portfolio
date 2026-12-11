import { useCallback, useEffect, useRef, useState } from "react";
import { Award, GraduationCap, Maximize2, X } from "lucide-react";
import { credentials, education, sections } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

/**
 * Shared card body for both scanned and text-only credentials so the two forms
 * can never drift apart. Rendered with spans so it is valid inside a <button>.
 */
function CredentialBody({ credential, hasScan }) {
  return (
    <span className="flex flex-1 flex-col p-5">
      <span className="flex items-start gap-3">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
          <Award size={16} aria-hidden="true" />
        </span>
        <span className="font-display text-base font-bold text-ink">
          {credential.title}
        </span>
      </span>

      <span className="mt-auto pt-4">
        <span className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
          <span className="text-muted">
            {credential.issuer ?? "Issuer not listed"}
          </span>
          {credential.year && (
            <span className="font-medium text-ink">{credential.year}</span>
          )}
        </span>

        <span className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-sm border border-line bg-canvas px-2 py-0.5 text-xs font-medium text-muted">
            {credential.type}
          </span>
          {hasScan && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
              <Maximize2 size={14} aria-hidden="true" />
              View certificate
            </span>
          )}
        </span>
      </span>
    </span>
  );
}

function Education() {
  const { eyebrow, title } = sections.education;
  const [activeId, setActiveId] = useState(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const overlayRef = useRef(null);
  const closeTimerRef = useRef(null);

  const activeCredential =
    credentials.find((item) => item.id === activeId && item.thumbSrc) ?? null;

  const closeCertificate = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) {
      setActiveId(null);
      return;
    }

    overlay.classList.add("is-closing");
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    closeTimerRef.current = window.setTimeout(
      () => setActiveId(null),
      reduceMotion ? 0 : 180,
    );
  }, []);

  useEffect(() => {
    if (!activeId) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeCertificate();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      triggerRef.current?.focus?.();
    };
  }, [activeId, closeCertificate]);

  const openCertificate = (event, id) => {
    triggerRef.current = event.currentTarget;
    setActiveId(id);
  };

  return (
    <Section id="education" eyebrow={eyebrow} title={title}>
      <div className="space-y-10">
        <Reveal>
          <article className="rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/50 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-base text-muted">
                    {education.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                {education.period && (
                  <span className="rounded-sm border border-line bg-canvas px-3 py-1 text-sm font-medium text-muted">
                    {education.period}
                  </span>
                )}
                {education.cgpa && (
                  <span className="rounded-sm border border-line bg-canvas px-3 py-1 text-sm font-semibold text-ink">
                    CGPA {education.cgpa}
                  </span>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="font-display text-lg font-bold text-ink">
              Certifications
            </h3>
            <p className="mt-1 text-sm text-muted">
              Certificates, courses and programs. Select a scan to view it at
              full size.
            </p>
          </Reveal>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map((credential, index) => {
              const hasScan = Boolean(credential.thumbSrc);

              return (
                <li key={credential.id} className="flex">
                  <Reveal direction="up" index={index} className="flex w-full">
                    {hasScan ? (
                      <button
                        type="button"
                        onClick={(event) =>
                          openCertificate(event, credential.id)
                        }
                        aria-haspopup="dialog"
                        className="group flex w-full flex-col overflow-hidden rounded-lg border border-line bg-surface text-left transition-colors hover:border-accent/50"
                      >
                        <span className="block aspect-[4/3] w-full overflow-hidden border-b border-line bg-canvas p-3">
                          <img
                            src={credential.thumbSrc}
                            alt=""
                            width={credential.thumbWidth}
                            height={credential.thumbHeight}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </span>
                        <CredentialBody credential={credential} hasScan />
                      </button>
                    ) : (
                      <article className="flex w-full flex-col rounded-lg border border-line bg-surface transition-colors hover:border-accent/50">
                        <CredentialBody credential={credential} hasScan={false} />
                      </article>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {activeCredential && (
        <div
          ref={overlayRef}
          className="lightbox-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeCertificate();
          }}
        >
          <div className="lightbox-panel flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-pop">
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h3
                  id="certificate-dialog-title"
                  className="font-display text-lg font-bold text-ink"
                >
                  {activeCredential.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {activeCredential.type} ·{" "}
                  {activeCredential.issuer ?? "Issuer not listed"}
                  {activeCredential.year
                    ? ` · ${activeCredential.year}`
                    : ""}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCertificate}
                aria-label="Close certificate"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto bg-canvas p-4">
              <img
                src={activeCredential.fullSrc ?? activeCredential.thumbSrc}
                alt={activeCredential.alt}
                width={
                  activeCredential.fullWidth ?? activeCredential.thumbWidth
                }
                height={
                  activeCredential.fullHeight ?? activeCredential.thumbHeight
                }
                className="mx-auto h-auto max-h-[70vh] w-auto max-w-full rounded-md object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

export default Education;
