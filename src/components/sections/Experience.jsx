import { Award, Briefcase } from "lucide-react";
import { experience, sections } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

const kindMeta = {
  internship: { label: "Internship", Icon: Briefcase },
  recognition: { label: "Recognition", Icon: Award },
};

function Experience() {
  const { eyebrow, title } = sections.experience;

  return (
    <Section id="experience" eyebrow={eyebrow} title={title}>
      <div className="relative">
        <span aria-hidden="true" data-line className="timeline-track">
          <span className="timeline-line" />
        </span>
        <ol className="space-y-8 pl-6 sm:pl-8">
          {experience.map((item, index) => {
            const { label, Icon } = kindMeta[item.kind] || kindMeta.internship;
            const isInternship = item.kind === "internship";

            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[33px] flex size-4 items-center justify-center rounded-full border-2 border-accent sm:-left-[41px] ${
                    isInternship ? "bg-accent" : "bg-surface"
                  }`}
                />

                <Reveal
                  direction={index % 2 === 0 ? "left" : "right"}
                  index={index}
                >
                  <article className="rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-ink">
                        <Icon
                          size={13}
                          className="text-accent"
                          aria-hidden="true"
                        />
                        {label}
                      </span>

                      {item.period && (
                        <p className="text-sm font-medium text-muted">
                          {item.period}
                        </p>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-ink text-balance">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {item.org}
                    </p>

                    {item.bullets?.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted text-pretty">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

export default Experience;
