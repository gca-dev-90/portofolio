import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section
      className="min-h-[calc(100vh-8rem)] bg-ink pb-16 pt-24 text-paper sm:pb-20 sm:pt-28 lg:pb-28 lg:pt-36 sticky top-0 z-[1]"
      aria-labelledby="hero-title"
    >
      <div className="site-grid">
        <Reveal
          direction="up"
          delay={0}
          className="col-span-4 mt-10 lg:col-span-11 lg:mt-16"
        >
          <h1
            id="hero-title"
            className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Computer Science student building practical web solutions with a
            focus on usability, problem-solving, and real-world impact.
          </h1>
        </Reveal>

        <Reveal
          direction="up"
          delay={350}
          className="col-span-4 mt-12 border-t hairline-paper pt-6 lg:col-span-5 lg:col-start-8 lg:mt-20"
        >
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-paper/20 lg:h-16 lg:w-16">
              <Image
                src="/george.jpg"
                alt={profile.name}
                fill
                sizes="(min-width: 1024px) 64px, 56px"
                className="object-cover saturate-[0.85]"
              />
            </div>
            <p className="text-base leading-relaxed text-paper/78 md:text-lg">
              {profile.name} / {profile.role} / {profile.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
