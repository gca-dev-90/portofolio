import { experienceRows, profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="bg-ink py-24 text-paper md:py-32 lg:py-44 sticky top-0 z-[4] rounded-t-2xl"
    >
      <div className="site-grid">
        <Reveal direction="left" className="col-span-4 lg:col-span-3">
          <p className="eyebrow text-sienna">Experience — 03</p>
        </Reveal>

        <div className="col-span-4 mt-10 lg:col-span-9 lg:mt-0">
          <Reveal direction="up">
            <h2
              id="experience-title"
              className="font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl lg:text-7xl"
            >
              Education, client work, and practical development.
            </h2>
          </Reveal>

          <Reveal direction="up" delay={200} className="mt-14 border-t hairline-paper">
            {/* Mobile card layout */}
            <div className="divide-y divide-paper/20 lg:hidden">
              {experienceRows.map((row) => (
                <div key={`${row.year}-${row.company}`} className="py-6 space-y-2">
                  <p className="eyebrow text-paper/50">{row.year}</p>
                  <p className="font-medium text-paper">{row.company}</p>
                  <p className="text-sm text-paper/70">{row.role}</p>
                  <p className="text-sm text-paper/55 leading-relaxed">{row.note}</p>
                </div>
              ))}
            </div>

            {/* Desktop table */}
            <table className="hidden w-full border-collapse text-left lg:table">
              <caption className="sr-only">
                Experience and education for {profile.name}
              </caption>
              <thead>
                <tr className="border-b hairline-paper">
                  {["Year", "Company", "Role", "Note"].map((heading) => (
                    <th key={heading} scope="col" className="eyebrow py-4 pr-6 text-paper/58">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {experienceRows.map((row) => (
                  <tr key={`${row.year}-${row.company}`} className="border-b hairline-paper">
                    <td className="py-5 pr-6 align-top text-paper/78">{row.year}</td>
                    <td className="py-5 pr-6 align-top font-medium">{row.company}</td>
                    <td className="py-5 pr-6 align-top text-paper/78">{row.role}</td>
                    <td className="py-5 pr-0 align-top text-paper/78">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
