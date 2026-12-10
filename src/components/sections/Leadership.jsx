import { motion, useReducedMotion } from "framer-motion";
import { Leaf, Lightbulb, Users } from "lucide-react";
import { leadership, sections } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

const leadershipIcons = {
  "code-connection": Users,
  eec: Leaf,
  iic: Lightbulb,
};

function Leadership() {
  const { eyebrow, title } = sections.leadership;
  const reduceMotion = useReducedMotion();

  return (
    <Section id="leadership" eyebrow={eyebrow} title={title}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {leadership.map((item, index) => {
          const Icon = leadershipIcons[item.id] || Users;

          return (
            <Reveal key={item.id} delay={index * 0.06} className="flex">
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex w-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>

                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>

                {item.role && (
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.role}
                  </p>
                )}

                {item.org && (
                  <p className="mt-1 text-sm text-muted">{item.org}</p>
                )}
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Leadership;
