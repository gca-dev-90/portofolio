import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { IframePreview } from "@/components/IframePreview";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const imageFirst = index % 2 === 1;
  const textClass = imageFirst
    ? "lg:col-span-5 lg:col-start-8"
    : "lg:col-span-5";
  const imageClass = imageFirst
    ? "lg:col-span-6 lg:col-start-1 lg:row-start-1"
    : "lg:col-span-6 lg:col-start-7";

  const liveLink = project.links.find((l) => l.label === "Live");
  const liveUrl = liveLink?.href.startsWith("http") ? liveLink.href : null;
  const hasScreenshot = !project.image.src.endsWith(".svg");

  return (
    <article className="site-grid border-t hairline-paper py-16 last:border-b md:py-24 lg:py-32">
      <div className={`col-span-4 ${textClass}`}>
        <Reveal direction="up" delay={0}>
          <p className="font-display text-5xl font-semibold leading-none text-sienna md:text-7xl">
            {project.number}
          </p>
          <h3 className="mt-8 font-display text-4xl font-semibold leading-tight md:text-6xl">
            {project.title}
          </h3>
        </Reveal>

        <Reveal direction="up" delay={150}>
          <dl className="mt-8 grid grid-cols-1 border-y hairline-paper text-sm sm:grid-cols-3">
            <div className="border-b hairline-paper py-4 sm:border-b-0 sm:border-r">
              <dt className="eyebrow text-paper/58">Year</dt>
              <dd className="mt-2 text-paper">{project.year}</dd>
            </div>
            <div className="border-b hairline-paper py-4 sm:border-b-0 sm:border-r sm:px-5">
              <dt className="eyebrow text-paper/58">Role</dt>
              <dd className="mt-2 text-paper">{project.role}</dd>
            </div>
            <div className="py-4 sm:px-5">
              <dt className="eyebrow text-paper/58">Stack</dt>
              <dd className="mt-2 text-paper">{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal direction="up" delay={300}>
          <div className="mt-8 space-y-5 text-base leading-[1.62] text-paper/78 md:text-lg">
            <p>{project.problem}</p>
            <p>{project.approach}</p>
            <p className="border-l border-sienna pl-5 text-paper">
              {project.outcome}
            </p>
          </div>
        </Reveal>

        {project.links.length > 0 && (
          <Reveal direction="up" delay={450}>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[0.72rem] font-bold uppercase tracking-[0.16em]">
              {project.links.map((link) => (
                <Link
                  key={`${project.number}-${link.label}`}
                  href={link.href}
                  className="transition-colors hover:text-sienna"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                >
                  {link.label} <span aria-hidden="true">&#8599;</span>
                </Link>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <Reveal
        image
        delay={120}
        className={`col-span-4 mt-12 overflow-hidden bg-paper/10 lg:mt-0 ${imageClass}`}
      >
        <div className="group relative aspect-[16/10] w-full overflow-hidden">
          {!hasScreenshot && liveUrl ? (
            <IframePreview src={liveUrl} title={project.title} />
          ) : (
            <>
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover saturate-[0.85] transition-transform duration-700 group-hover:scale-105"
                placeholder="blur"
                blurDataURL={project.image.blurDataURL}
                priority={index === 0}
              />
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/50"
                  aria-label={`Visit ${project.title} live site`}
                >
                  <span className="eyebrow translate-y-2 text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Visit site &#8599;
                  </span>
                </a>
              )}
            </>
          )}
        </div>
      </Reveal>
    </article>
  );
}
