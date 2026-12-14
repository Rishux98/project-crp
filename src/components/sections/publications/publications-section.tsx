import { Fragment } from "react";

import { PublicationCover } from "@/components/sections/publications/publication-cover";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { publicationOutlets, publicationsStatement } from "@/data/publications";

export function PublicationsSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Card titles sit one level below the section heading.
  const CardHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="publications" className="pb-20 sm:pb-28">
      <Container className="max-w-5xl">
        <SectionHeading
          eyebrow="Publications"
          title="Conference"
          highlight="Publications"
          as={headingAs}
          className="mb-10"
        />

        {/* Statement with the publication outlets highlighted */}
        <Reveal>
          <p className="mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white px-6 py-8 text-center text-base leading-relaxed text-gray-700 shadow-sm sm:px-10 sm:text-lg">
            {publicationsStatement.before}{" "}
            {publicationOutlets.map((outlet, i) => (
              <Fragment key={outlet.title}>
                {i > 0 && (i === publicationOutlets.length - 1 ? " or " : ", ")}
                <strong className="text-primary font-semibold">
                  {outlet.mention}
                </strong>
              </Fragment>
            ))}
            {publicationsStatement.after}
          </p>
        </Reveal>

        {/* Book-cover cards */}
        <ul className="mt-14 flex flex-wrap items-stretch justify-center gap-8 sm:gap-12">
          {publicationOutlets.map((outlet, i) => {
            const card = (
              <article className="group flex h-full w-64 flex-col items-center rounded-2xl border border-gray-200 bg-white p-5 pb-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                {/* Cover tilts like a book being picked up */}
                <div className="w-full [transform:perspective(900px)] transition-transform duration-500 group-hover:[transform:perspective(900px)_rotateY(-10deg)_rotateX(2deg)]">
                  <PublicationCover outlet={outlet} />
                </div>
                <CardHeading className="mt-6 text-lg leading-snug font-semibold tracking-tight text-gray-900">
                  {outlet.title}
                </CardHeading>
                <span className="bg-primary/8 text-primary mt-3 rounded-full px-3 py-1 text-xs font-medium">
                  {outlet.badge}
                </span>
              </article>
            );

            return (
              <li key={outlet.title}>
                <Reveal from="zoom" delay={i * 200} className="h-full">
                  {outlet.href ? (
                    <a
                      href={outlet.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
