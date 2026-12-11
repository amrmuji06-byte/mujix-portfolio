import { Fragment } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { hero, profile } from "../../data/portfolio";
import { useRotatingText } from "../../hooks/useRotatingText";
import { useReducedMotion } from "../../hooks/useMotionPreference";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";

const gridStyle = {
  backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
  maskImage: "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 70%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 70%)",
};

const nameWords = profile.name.split(" ");

function Hero({ entranceReady }) {
  const reduceMotion = useReducedMotion();
  const roleIndex = useRotatingText(
    profile.roles,
    2800,
    reduceMotion || !entranceReady,
  );

  const socialLinks = [
    { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  ].filter((link) => link.href);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      data-ready={entranceReady ? "true" : "false"}
      className="hero relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={gridStyle} />

      <div className="container-page py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-16">
          <div>
            <Reveal
              as="p"
              direction="up"
              index={0}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium"
            >
              <span
                aria-hidden="true"
                data-ambient
                className="status-dot size-2 rounded-full bg-accent"
              />
              {profile.availability}
            </Reveal>

            <h1
              id="hero-title"
              className="mt-6 font-display text-display font-extrabold text-balance"
            >
              {nameWords.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="hero-word-mask">
                    <span
                      className="hero-word"
                      style={{ "--i": index }}
                    >
                      {word}
                    </span>
                  </span>
                  {index < nameWords.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h1>

            <Reveal
              as="p"
              direction="up"
              index={1}
              className="role-line mt-4 font-display text-2xl font-semibold text-accent sm:text-3xl"
            >
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden="true" className="inline-block min-h-[1.3em]">
                {reduceMotion ? (
                  profile.roles.join(" · ")
                ) : (
                  <span key={roleIndex} className="role-word">
                    {profile.roles[roleIndex]}
                  </span>
                )}
              </span>
            </Reveal>

            <Reveal
              as="p"
              direction="up"
              index={2}
              className="mt-6 max-w-xl text-lg text-muted text-pretty"
            >
              {profile.valueStatement}
            </Reveal>

            <Reveal
              as="div"
              direction="up"
              index={3}
              className="mt-8 flex flex-wrap gap-3"
            >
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
            </Reveal>

            <Reveal
              as="ul"
              direction="up"
              index={4}
              className="mt-8 flex items-center gap-3"
            >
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
            </Reveal>
          </div>

          {hero.portrait?.src && (
            <Reveal
              as="figure"
              direction="flip-right"
              index={2}
              className="mx-auto w-full max-w-xs sm:max-w-sm lg:mx-0 lg:max-w-none"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[1.4rem] border border-line"
                />
                <div data-ambient className="hero-float relative">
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
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
