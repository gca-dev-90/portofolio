import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-ink py-24 text-paper md:py-32 lg:py-44 relative z-[3]"
    >
      <div className="site-grid">
        <Reveal className="col-span-4 lg:col-span-12">
          <div className="border-t hairline-paper pt-6">
            <p className="eyebrow text-sienna">
              Selected work / {profile.yearRange}
            </p>
            <h2
              id="work-title"
              className="mt-8 max-w-5xl font-display text-3xl font-semibold leading-none sm:text-4xl md:text-6xl lg:text-8xl"
            >
              Project studies for useful, client-facing web products.
            </h2>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 lg:mt-28">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
