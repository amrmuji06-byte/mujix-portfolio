import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { hero, profile } from "../../data/portfolio";
import { useRotatingText } from "../../hooks/useRotatingText";
import Button from "../ui/Button";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";

const gridStyle = {
  backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
  maskImage: "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 70%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 70%)",
};

function Hero() {
  const reduceMotion = useReducedMotion();
  const roleIndex = useRotatingText(profile.roles, 2600, reduceMotion);

  // Entrance animation for everything except the h1 (keeps LCP fast).
  const fade = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: "easeOut" },
        };

  const socialLinks = [
    { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  ].filter((link) => link.href);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={gridStyle} />

      <div className="container-page py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-16">
          <div>
            <motion.p
              {...fade(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium"
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              {profile.availability}
            </motion.p>

            <h1
              id="hero-title"
              className="mt-6 font-display text-display font-extrabold"
            >
              {profile.name}
            </h1>

            <motion.p
              {...fade(0.1)}
              className="mt-4 font-display text-2xl font-semibold text-accent sm:text-3xl"
            >
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden="true" className="inline-block min-h-[1.3em]">
                {reduceMotion ? (
                  profile.roles.join(" · ")
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      className="inline-block"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {profile.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
            </motion.p>

            <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg text-muted">
              {profile.valueStatement}
            </motion.p>

            <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap gap-3">
              <Button href="#projects" icon={ArrowRight}>
                {hero.ctaProjects}
              </Button>
              {profile.resume.enabled && (
                <Button
                  href={profile.resume.href}
                  variant="secondary"
                  icon={Download}
                  download={profile.resume.downloadName}
                  aria-label={profile.resume.ariaLabel}
                >
                  {hero.ctaResume}
                </Button>
              )}
              <Button href="#contact" variant="secondary">
                {hero.ctaContact}
              </Button>
            </motion.div>

            <motion.ul {...fade(0.4)} className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={external ? `${label} (opens in a new tab)` : label}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex size-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon size={20} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {hero.portrait?.src && (
            <motion.figure
              {...fade(0.15)}
              className="mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:max-w-none"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[1.4rem] border border-line"
                />
                <img
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  width={hero.portrait.width}
                  height={hero.portrait.height}
                  fetchPriority="high"
                  decoding="async"
                  className="relative aspect-square w-full rounded-lg border border-line bg-surface object-cover object-[50%_30%] shadow-pop"
                />
              </div>
            </motion.figure>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
