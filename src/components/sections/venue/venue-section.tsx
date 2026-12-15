import {
  Images,
  MapPin,
  Navigation,
  SquareArrowOutUpRight,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ZoomCarousel } from "@/components/shared/zoom-carousel";
import {
  attractions,
  commuteOptions,
  travelRoutes,
  venueGallery,
  venueInfo,
  venueIntro,
  venueMapUrls,
} from "@/data/venue";

// Bars use a square-root scale so short and long trips both stay readable.
const maxDistance = Math.max(...travelRoutes.map((r) => r.distanceKm));
const barWidth = (km: number) => `${Math.sqrt(km / maxDistance) * 100}%`;

export function VenueSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Group titles sit one level below the section heading, card titles below those.
  const GroupHeading = headingAs === "h1" ? "h2" : "h3";
  const CardHeading = headingAs === "h1" ? "h3" : "h4";

  return (
    <section id="venue" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Discover Rourkela"
          title="About the"
          highlight="Venue"
          description={venueIntro}
          as={headingAs}
        />

        {/* Map + gallery */}
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal from="left" className="h-full lg:col-span-3">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
              <div className="relative h-80 overflow-hidden rounded-xl bg-gray-100 sm:h-96 lg:h-auto lg:min-h-96 lg:flex-1">
                <iframe
                  src={venueMapUrls.embed}
                  title={`Map showing ${venueInfo.name}, ${venueInfo.institute}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>

              <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:flex-col lg:items-start">
                <div className="flex gap-4">
                  <span className="bg-primary flex size-11 shrink-0 items-center justify-center rounded-full text-white shadow-md">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <GroupHeading className="font-semibold tracking-tight text-gray-900">
                      {venueInfo.name}
                    </GroupHeading>
                    <address className="mt-1 text-sm leading-relaxed text-gray-600 not-italic">
                      {venueInfo.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3">
                  <a
                    href={venueMapUrls.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary hover:bg-brand-hover inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
                  >
                    <Navigation className="size-4" />
                    Get Directions
                  </a>
                  <a
                    href={venueMapUrls.open}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-primary/30 text-primary hover:bg-primary/5 inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    <SquareArrowOutUpRight className="size-4" />
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal from="right" delay={150} className="h-full lg:col-span-2">
            <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
              <ZoomCarousel
                slides={venueGallery}
                className="aspect-4/3 rounded-xl shadow-none lg:aspect-auto lg:min-h-80 lg:flex-1"
              />
              <div className="p-5 sm:p-6">
                <GroupHeading className="flex items-center gap-2 font-semibold tracking-tight text-gray-900">
                  <Images className="text-primary size-5" />
                  Campus Gallery
                </GroupHeading>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {venueInfo.description}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* How to reach */}
        <div className="mt-20">
          <Reveal>
            <GroupHeading className="flex items-center justify-center gap-4 text-center text-2xl font-semibold tracking-tight text-gray-800">
              <span className="to-brand-light hidden h-px w-16 bg-linear-to-r from-transparent sm:block" />
              How to Reach
              <span className="from-brand-light hidden h-px w-16 bg-linear-to-r to-transparent sm:block" />
            </GroupHeading>
          </Reveal>

          <ul className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {travelRoutes.map(
              (
                {
                  mode,
                  title,
                  code,
                  icon: Icon,
                  description,
                  distanceKm,
                  travelTime,
                },
                i
              ) => (
                <li key={code}>
                  <Reveal from="bottom" delay={i * 120} className="h-full">
                    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                      <div className="flex items-center justify-between">
                        <span className="bg-primary/8 text-primary group-hover:bg-primary flex size-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white">
                          <Icon className="size-5" />
                        </span>
                        <span className="bg-sand text-primary rounded-md px-2 py-1 font-mono text-xs font-medium tracking-wider">
                          {code}
                        </span>
                      </div>
                      <p className="text-brand-light mt-5 text-xs font-medium tracking-[0.18em] uppercase">
                        {mode}
                      </p>
                      <CardHeading className="mt-1 text-lg font-semibold tracking-tight text-gray-900">
                        {title}
                      </CardHeading>
                      <p className="mt-2 mb-6 text-sm leading-relaxed text-gray-600">
                        {description}
                      </p>

                      <div className="mt-auto">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-primary text-2xl font-light tracking-tight whitespace-nowrap">
                            ~{distanceKm}
                            <span className="ml-1 text-sm font-medium">km</span>
                          </span>
                          <span className="text-xs whitespace-nowrap text-gray-500">
                            {travelTime}
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className="bg-sand mt-2 h-1.5 overflow-hidden rounded-full"
                        >
                          <div
                            className="from-primary to-brand-light h-full rounded-full bg-linear-to-r"
                            style={{ width: barWidth(distanceKm) }}
                          />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Around Rourkela + good to know */}
        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <GroupHeading className="text-2xl font-semibold tracking-tight text-gray-800">
                Around Rourkela
              </GroupHeading>
              <span className="from-primary to-brand-light mt-3 block h-1 w-14 rounded-full bg-linear-to-r" />
            </Reveal>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {attractions.map(
                ({ name, category, icon: Icon, description }, i) => (
                  <li key={name}>
                    <Reveal
                      from="zoom"
                      delay={(i % 2) * 120}
                      className="h-full"
                    >
                      <article className="group hover:border-primary/30 flex h-full gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md">
                        <span className="bg-brand-soft/60 text-primary group-hover:bg-primary flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 group-hover:text-white">
                          <Icon className="size-5" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <CardHeading className="font-semibold text-gray-900">
                              {name}
                            </CardHeading>
                            <span className="bg-primary/8 text-primary rounded-full px-2 py-0.5 text-[0.7rem] font-medium tracking-wider uppercase">
                              {category}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                            {description}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  </li>
                )
              )}
            </ul>
          </div>

          <Reveal from="right" className="h-full">
            <div className="from-brand-deep via-primary to-brand-hover h-full rounded-2xl bg-linear-to-br p-5 text-white shadow-xl sm:p-8">
              <GroupHeading className="text-brand-light text-2xl font-semibold tracking-tight">
                Good to Know
              </GroupHeading>
              <ul className="mt-6 space-y-6">
                {commuteOptions.map(({ title, icon: Icon, description }) => (
                  <li key={title} className="flex gap-4">
                    <span className="text-brand-light flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <CardHeading className="font-medium">{title}</CardHeading>
                      <p className="mt-1 text-sm leading-relaxed text-white/75">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
