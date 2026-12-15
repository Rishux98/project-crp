import Link from "next/link";
import { ArrowRight, Info, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  accommodationIntro,
  accommodationNote,
  accommodationOptions,
} from "@/data/accommodation";

const TBA = "To be announced";

export function AccommodationSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const CardHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="accommodation" className="pb-20 sm:pb-28">
      <Container className="max-w-5xl">
        <SectionHeading
          eyebrow="Plan your stay"
          title="Delegate"
          highlight="Accommodation"
          description={accommodationIntro}
          as={headingAs}
        />

        <ul className="grid items-stretch gap-6 md:grid-cols-2">
          {accommodationOptions.map(
            ({ title, tag, location, icon: Icon, description, details }, i) => (
              <li key={title}>
                <Reveal
                  from={i % 2 === 0 ? "left" : "right"}
                  delay={i * 150}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    {/* Maroon header band */}
                    <div className="from-brand-deep via-primary to-brand-hover grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 bg-linear-to-br px-5 py-5 text-white sm:px-6 lg:grid-cols-[auto_1fr_auto]">
                      <span className="text-brand-light flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-6" />
                      </span>
                      <div>
                        <CardHeading className="text-xl font-semibold tracking-tight">
                          {title}
                        </CardHeading>
                        <p className="text-brand-soft mt-0.5 flex items-center gap-1.5 text-sm">
                          <MapPin className="size-3.5 shrink-0" />
                          {location}
                        </p>
                      </div>
                      <span className="bg-brand-light text-rock col-span-2 justify-self-start rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider uppercase lg:col-span-1 lg:self-start">
                        {tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="mb-6 text-sm leading-relaxed text-gray-600">
                        {description}
                      </p>
                      <dl className="bg-sand mt-auto divide-y divide-gray-200 rounded-xl text-sm">
                        {details.map(({ label, value }) => (
                          <div
                            key={label}
                            className="flex items-center justify-between gap-4 px-4 py-2.5"
                          >
                            <dt className="text-gray-500">{label}</dt>
                            <dd
                              className={
                                value
                                  ? "text-right font-medium text-gray-900"
                                  : "text-xs font-medium tracking-wide text-gray-400"
                              }
                            >
                              {value ?? TBA}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          )}
        </ul>

        {/* Note */}
        <Reveal delay={100} className="mt-10">
          <p className="border-brand-light/60 bg-brand-soft/30 mx-auto flex max-w-3xl gap-3 rounded-xl border-l-4 px-5 py-4 text-sm leading-relaxed text-gray-700">
            <Info className="text-primary mt-0.5 size-5 shrink-0" />
            {accommodationNote}
          </p>
        </Reveal>

        {/* Help */}
        <Reveal delay={150} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="bg-primary hover:bg-brand-hover group inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
            >
              Ask about accommodation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/venue"
              className="border-primary/30 text-primary hover:bg-primary/5 inline-flex items-center gap-2 rounded-lg border bg-white px-5 py-2.5 text-sm font-medium transition-colors"
            >
              How to reach the venue
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
