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
        <div className="lg:col-span-7">
          <Reveal direction="left">
            <p className="text-base leading-relaxed text-muted text-pretty sm:text-lg">
              {about.summary}
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.facts.map((fact, index) => {
              const Icon = factIcons[fact.label] || Compass;
              return (
                <li key={fact.label} className="flex">
                  <Reveal
                    direction="up"
                    index={index}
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

        {about.photo?.src && (
          <Reveal direction="right" className="lg:col-span-5">
            <figure>
              <img
                src={about.photo.src}
                alt={about.photo.alt}
                width={about.photo.width}
                height={about.photo.height}
                loading="lazy"
                decoding="async"
                className="mx-auto w-full max-w-xs rounded-lg border border-line bg-surface object-cover object-[50%_30%] shadow-pop sm:max-w-sm lg:max-w-sm"
              />
            </figure>
          </Reveal>
        )}
      </div>

      {about.gallery?.src && (
        <Reveal direction="scale" className="mt-12">
          <div className="grid items-center gap-6 rounded-lg border border-line bg-surface p-4 sm:grid-cols-[minmax(0,16rem)_1fr] sm:p-6">
            <img
              src={about.gallery.src}
              alt={about.gallery.alt}
              width={about.gallery.width}
              height={about.gallery.height}
              loading="lazy"
              decoding="async"
              className="mx-auto w-full max-w-xs rounded-md border border-line bg-canvas object-cover object-[50%_30%] sm:mx-0 sm:max-w-none"
            />
            <div>
              <h3 className="font-display text-lg font-bold text-ink">Gallery</h3>
              <p className="mt-2 text-muted text-pretty">{about.gallery.caption}</p>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}

export default About;
