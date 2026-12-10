import { Award, GraduationCap } from "lucide-react";
import { certifications, education, sections } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

function Education() {
  const { eyebrow, title } = sections.education;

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
          </Reveal>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <li key={cert.title} className="flex">
                <Reveal
                  delay={index * 0.05}
                  className="flex w-full flex-col justify-between rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                      <Award size={16} aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-base font-bold text-ink">
                      {cert.title}
                    </h4>
                  </div>

                  {(cert.issuer || cert.year) && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm text-muted">
                      <span>{cert.issuer ?? ""}</span>
                      {cert.year && (
                        <span className="font-medium text-ink">
                          {cert.year}
                        </span>
                      )}
                    </div>
                  )}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export default Education;
