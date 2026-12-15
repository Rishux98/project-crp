import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { HeroMarquee } from "@/components/sections/hero/hero-marquee";
import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { heroActions, heroSlides } from "@/data/hero";
import type { HeroAction } from "@/types/hero";
import { cn } from "@/lib/utils";

interface HeroFact {
  label: string;
  value: string;
  subValue?: string;
  icon: LucideIcon;
}

const facts: HeroFact[] = [
  { label: "Date", value: siteConfig.dates, icon: Calendar },
  { label: "Location", value: siteConfig.venue, icon: MapPin },
];

const actionClass: Record<HeroAction["variant"], string> = {
  crimson:
    "border-[#A83242] bg-[#7D1D2B] text-white shadow-lg shadow-black/25 hover:bg-[#932334]",
  brown:
    "border-[#5A342B]/70 bg-[#2C1814]/85 text-white backdrop-blur-md hover:border-white/75 hover:bg-white hover:font-medium hover:text-[#241210] focus-visible:border-white/75 focus-visible:bg-white focus-visible:font-medium focus-visible:text-[#241210]",
  light:
    "border-white/75 bg-white text-[#241210] font-medium shadow-lg shadow-black/20 hover:bg-[#F7EFEA]",
};

export function HeroSection() {
  return (
    <section className="flex min-h-svh flex-col bg-black lg:h-svh lg:min-h-[620px]">
      <div className="relative isolate flex flex-1 items-center overflow-hidden">
        {/* 1. Crossfading Campus & Event Background */}
        <HeroSlideshow slides={heroSlides} />

        {/* 2. Neutral dark shade so the text stays readable over the photos */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-linear-to-r from-black/60 via-black/35 to-black/10"
        />

        <Container className="w-full max-w-none pt-24 pb-6 sm:pt-28 sm:pb-8 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Unbolded Left-to-Middle Typography, Metadata & CTAs */}
            <div className="max-w-4xl lg:col-span-9">
              {/* Organiser line */}
              <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] text-[#E8C39E] uppercase sm:text-xs sm:tracking-[0.3em]">
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-[#E2B15B] sm:w-10"
                />
                <span>
                  {siteConfig.organizer.department}
                  <span className="hidden sm:inline"> · </span>
                  <span className="block sm:inline">{siteConfig.venue}</span>
                </span>
              </p>

              {/* Short name (large) + full conference title */}
              <h1 className="font-heading mt-5">
                <span className="block text-5xl leading-none font-bold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
                  {siteConfig.shortName}{" "}
                  <span className="from-brand-bright to-brand-light bg-linear-to-r bg-clip-text font-semibold text-transparent">
                    {siteConfig.year}
                  </span>
                </span>
                <span className="mt-4 block max-w-3xl text-xl leading-snug font-light text-white/90 sm:text-2xl lg:text-3xl">
                  {siteConfig.title}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-5 border-l-2 border-[#E2B15B] pl-4 text-sm font-medium tracking-[0.12em] text-[#F5DEC6] uppercase sm:text-base">
                {siteConfig.subtitle}
              </p>

              {/* Description */}
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                {siteConfig.description}
              </p>

              {/* Metadata Cards (Date, Location) */}
              <dl className="mt-7 flex flex-wrap gap-3">
                {facts.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/15 bg-[#2B1714]/80 py-3 pr-6 pl-3 backdrop-blur-md transition-colors hover:border-[#E8C39E]/45 sm:w-auto"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E8C39E]/30 bg-[#4A1B20]/80">
                      <Icon className="size-4 text-[#F3C69F]" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-medium tracking-[0.16em] text-[#DFC4B0] uppercase">
                        {label}
                      </dt>
                      <dd className="truncate text-sm font-normal text-white sm:text-base">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {heroActions.map((action, idx) => {
                  const isSecondaryWhiteOnHover =
                    action.variant === "light" || action.variant === "brown";

                  return (
                    <Link
                      key={action.href}
                      href={action.href}
                      className={cn(
                        "relative inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-normal transition-all duration-200 sm:text-base",
                        isSecondaryWhiteOnHover
                          ? actionClass.brown
                          : actionClass[action.variant]
                      )}
                    >
                      <span>{action.label}</span>
                      {idx === 0 && <ArrowRight className="size-4" />}

                      {action.live && (
                        <span className="absolute -top-2.5 -right-2 flex items-center gap-1.5 rounded-full border border-[#E8C39E]/50 bg-[#241210] px-2 py-0.5 text-[10px] font-medium tracking-wider text-white shadow-md">
                          <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                          </span>
                          LIVE
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Partner & Conference Ticker */}
      <HeroMarquee />
    </section>
  );
}
