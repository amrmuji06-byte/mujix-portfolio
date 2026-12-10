import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects, sections } from "../../data/portfolio";
import { GitHubIcon } from "../ui/BrandIcons";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

function Projects() {
  const { eyebrow, title } = sections.projects;
  const reduceMotion = useReducedMotion();

  return (
    <Section id="projects" eyebrow={eyebrow} title={title}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const hasTech = Boolean(project.tech && project.tech.length > 0);
          const repoUrl = project.links?.repo;
          const liveUrl = project.links?.live;
          const hasLinks = Boolean(repoUrl || liveUrl);
          const numberLabel = String(index + 1).padStart(2, "0");

          return (
            <Reveal key={project.id} delay={index * 0.07} className="flex">
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex w-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent/50"
              >
                {project.visual?.src ? (
                  <div className="aspect-video w-full overflow-hidden border-b border-line bg-canvas">
                    <img
                      src={project.visual.src}
                      alt={project.visual.alt || project.title}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas/60 px-6 py-4">
                    <span className="font-display text-sm font-bold tracking-wider text-accent">
                      {numberLabel}
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-2 text-xs text-muted">
                      {project.status && (
                        <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-medium text-ink">
                          {project.status}
                        </span>
                      )}
                      {project.period && <span>{project.period}</span>}
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.pitch}
                  </p>

                  {project.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm text-muted">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(hasTech || hasLinks) && (
                    <div className="mt-auto pt-6">
                      {hasTech && (
                        <ul
                          aria-label={`${project.title} technologies`}
                          className="flex flex-wrap gap-2"
                        >
                          {project.tech.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-sm border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}

                      {hasLinks && (
                        <div
                          className={`flex flex-wrap gap-3 ${hasTech ? "mt-5" : ""}`}
                        >
                          {repoUrl && (
                            <Button
                              href={repoUrl}
                              variant="secondary"
                              icon={GitHubIcon}
                              className="px-4 py-2 text-xs"
                            >
                              GitHub
                            </Button>
                          )}
                          {liveUrl && (
                            <Button
                              href={liveUrl}
                              variant="primary"
                              icon={ExternalLink}
                              className="px-4 py-2 text-xs"
                            >
                              Live demo
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Projects;
