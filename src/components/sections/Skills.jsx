import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Code2, Layout, Wrench } from "lucide-react";
import { sections, skills } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

const categoryIcons = {
  frontend: Layout,
  languages: Code2,
  "backend-cloud": Cloud,
  tools: Wrench,
};

function Skills() {
  const { eyebrow, title } = sections.skills;
  const reduceMotion = useReducedMotion();

  return (
    <Section id="skills" eyebrow={eyebrow} title={title}>
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group, index) => {
          const Icon = categoryIcons[group.id] || Code2;
          return (
            <Reveal key={group.id} delay={index * 0.06}>
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-line bg-canvas px-3 py-1.5 text-sm font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Skills;
