import Link from "next/link";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

const secondaryLinks = [
  { label: "GitHub", href: profile.links.githubHref },
  { label: "LinkedIn", href: profile.links.linkedinHref },
  { label: "Resume PDF", href: profile.links.resumeHref }
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-paper py-24 text-ink md:py-32 lg:py-44 sticky top-0 z-[5] rounded-t-2xl"
    >
      <div className="site-grid">
        <Reveal direction="up" className="col-span-4 lg:col-span-10">
          <p className="eyebrow text-ink/62">Contact — 04</p>
          <h2
            id="contact-title"
            className="mt-8 font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl lg:text-8xl"
          >
            Currently {profile.availability}.
          </h2>
        </Reveal>

        <Reveal
          direction="up"
          delay={300}
          className="col-span-4 mt-14 border-t hairline-ink pt-8 lg:col-span-8 lg:col-start-5"
        >
          <p className="break-all font-display text-xl font-semibold leading-tight sm:text-2xl md:text-4xl lg:text-5xl">
            {profile.links.email}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-[0.72rem] font-bold uppercase tracking-[0.16em]">
            {secondaryLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-sienna"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
