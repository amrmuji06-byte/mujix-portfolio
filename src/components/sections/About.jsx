import { Compass, GraduationCap, MapPin } from "lucide-react";
import { about, sections } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

const factIcons = {
  Location: MapPin,
  Education: GraduationCap,
  Focus: Compass,
};

function About() {
  const { eyebrow, title } = sections.about;

  return (
    <Section id="about" eyebrow={eyebrow} title={title}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-7">
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {about.summary}
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {about.facts.map((fact, index) => {
            const Icon = factIcons[fact.label] || Compass;
            return (
              <li key={fact.label} className="flex">
                <Reveal
                  delay={index * 0.06}
                  className="flex w-full items-start gap-4 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/50"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-ink">
                      {fact.value}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export default About;
