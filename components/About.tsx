import { profile, stackRows } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-paper py-24 text-ink md:py-32 lg:py-44 sticky top-0 z-[2] rounded-t-2xl"
    >
      <div className="site-grid">
        <Reveal direction="left" className="col-span-4 lg:col-span-3">
          <p id="about-title" className="eyebrow text-ink/62">
            About — 01
          </p>
          <div className="mt-10 hidden space-y-1 lg:block">
            <p className="eyebrow text-ink/38">Education</p>
            <p className="mt-3 text-sm font-medium leading-snug text-ink">
              {profile.education.institution}
            </p>
            <p className="text-sm leading-snug text-ink/60">
              {profile.education.qualification}
            </p>
            <p className="pt-1 text-sm text-ink/38">2024–2026</p>
          </div>
        </Reveal>

        <div className="col-span-4 mt-10 lg:col-span-7 lg:col-start-5 lg:mt-0">
          <Reveal direction="up" delay={100}>
            <div className="measure space-y-8 font-display text-xl leading-[1.62] text-ink/90 md:text-2xl">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal direction="up" delay={350} className="mt-14 border-t hairline-ink">
            <dl>
              {stackRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-4 gap-5 border-b hairline-ink py-5 md:grid-cols-8"
                >
                  <dt className="col-span-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink/62 md:col-span-2">
                    {row.label}
                  </dt>
                  <dd className="col-span-4 text-[0.76rem] font-bold uppercase leading-6 tracking-[0.16em] text-ink md:col-span-6">
                    {row.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
