import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { conferenceThemes, themesIntro } from "@/data/themes";

export function ThemesSection() {
  return (
    <section id="themes" className="pb-20 sm:pb-28">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Call for Papers"
          title="Conference"
          highlight="Themes"
          description={themesIntro}
        />

        {/* Centred rows of three, so an odd last row sits in the middle */}
        <ul className="flex flex-wrap justify-center gap-6">
          {conferenceThemes.map(({ title, icon: Icon, topics }, i) => (
            <li
              key={title}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
            >
              {/* Cards pop in one after another, left to right */}
              <Reveal from="zoom" delay={(i % 3) * 120} className="h-full">
                <article className="group hover:border-primary/30 relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  {/* Accent bar that grows across the top on hover */}
                  <span
                    aria-hidden="true"
                    className="from-primary to-brand-light absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r transition-transform duration-500 group-hover:scale-x-100"
                  />
                  {/* Large faint index number */}
                  <span
                    aria-hidden="true"
                    className="group-hover:text-primary/10 absolute top-3 right-5 text-5xl font-semibold text-gray-100 transition-colors"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="bg-primary/8 text-primary group-hover:bg-primary relative flex size-12 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white">
                    <Icon className="size-6" />
                  </div>

                  <h3 className="relative mt-5 text-lg leading-snug font-semibold text-gray-900">
                    {title}
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-gray-600">
                    {topics.map((topic) => (
                      <li key={topic} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="bg-brand-light mt-2 size-1.5 shrink-0 rounded-full"
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
