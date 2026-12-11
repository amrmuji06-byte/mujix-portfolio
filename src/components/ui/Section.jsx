import Reveal from "./Reveal";

/**
 * Consistent section shell with eyebrow, display heading, and optional intro.
 */
function Section({ id, eyebrow, title, intro, children }) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="container-page border-t border-line py-20 sm:py-24"
    >
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-3 font-display text-title font-bold text-balance"
        >
          {title}
        </h2>
        <span aria-hidden="true" className="section-underline" />
        {intro && (
          <p className="mt-4 max-w-2xl text-lg text-muted text-pretty">
            {intro}
          </p>
        )}
      </Reveal>

      <div className="mt-10 sm:mt-12">{children}</div>
    </section>
  );
}

export default Section;
