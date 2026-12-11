import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { contact, profile, sections } from "../../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

function Contact() {
  const { eyebrow, title, intro } = sections.contact;
  const [copyState, setCopyState] = useState("idle");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    timerRef.current = setTimeout(() => setCopyState("idle"), 2500);
  };

  const socialLinks = [
    { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
  ].filter((link) => link.href);

  const statusText =
    copyState === "copied"
      ? contact.copiedMessage
      : copyState === "error"
        ? "Could not access clipboard. Please copy the email address above."
        : "";

  return (
    <Section id="contact" eyebrow={eyebrow} title={title} intro={intro}>
      <Reveal>
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-flex min-h-11 break-all font-display text-xl font-bold text-ink transition-colors hover:text-accent sm:text-2xl"
              >
                {profile.email}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={`mailto:${profile.email}`} icon={Mail}>
                  {contact.mailtoLabel}
                </Button>

                <Button
                  variant="secondary"
                  icon={copyState === "copied" ? Check : Copy}
                  onClick={handleCopy}
                >
                  {copyState === "copied"
                    ? contact.copiedMessage
                    : contact.copyLabel}
                </Button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-[1.25rem] text-sm font-medium text-accent"
              >
                {statusText}
              </p>
            </div>

            {socialLinks.length > 0 && (
              <div className="border-t border-line pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Socials
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-md border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <span className="inline-flex items-center gap-3">
                          <Icon size={18} aria-hidden="true" />
                          {label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default Contact;
