import { Handshake, Mail } from "lucide-react";

import { SponsorLogo } from "@/components/sections/sponsorship/sponsor-logo";
import { SponsorMarquee } from "@/components/sections/sponsorship/sponsor-marquee";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import {
  sponsorCallToAction,
  sponsors,
  sponsorsIntro,
  technicalPartner,
} from "@/data/sponsors";

export function SponsorshipSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="sponsorship" className="pb-20 sm:pb-28">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Partners & collaborators"
          title="Our"
          highlight="Sponsors"
          description={sponsorsIntro}
          as={headingAs}
        />

        <Reveal>
          <SponsorMarquee sponsors={sponsors} />
        </Reveal>

        <SectionHeading
          eyebrow="In collaboration with"
          title="Our Technical"
          highlight="Partner"
          className="mt-24"
        />
        <Reveal from="zoom" className="flex justify-center">
          <SponsorLogo
            sponsor={technicalPartner}
            className="h-48 w-full max-w-md"
          />
        </Reveal>

        {/* Invitation to sponsor */}
        <Reveal delay={100} className="mt-24">
          <div className="from-primary to-brand-hover relative isolate overflow-hidden rounded-2xl bg-linear-to-r p-6 shadow-xl sm:p-10">
            <Handshake
              aria-hidden="true"
              className="text-brand-light/10 absolute -right-6 -bottom-8 -z-10 size-48"
            />
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <h2 className="text-brand-light text-2xl font-semibold tracking-tight">
                  {sponsorCallToAction.title}
                </h2>
                <p className="mt-3 leading-relaxed text-white/90">
                  {sponsorCallToAction.description}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`Sponsorship – ${siteConfig.shortName} ${siteConfig.year}`)}`}
                className="bg-brand-light text-rock hover:bg-brand-soft inline-flex shrink-0 items-center gap-2 rounded-lg px-5 py-3 text-xs font-semibold tracking-wider uppercase shadow-md transition-colors sm:px-6 sm:text-sm sm:tracking-[0.12em]"
              >
                <Mail className="size-4 shrink-0" />
                {sponsorCallToAction.label}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
