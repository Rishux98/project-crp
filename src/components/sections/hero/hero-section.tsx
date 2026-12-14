import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Images,
  MapPin,
  MonitorSmartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { HeroMarquee } from "@/components/sections/hero/hero-marquee";
import { HeroSlideshow } from "@/components/sections/hero/hero-slideshow";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import {
  heroActions,
  heroGalleryPreview,
  heroSlides,
  photoGalleryHref,
} from "@/data/hero";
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
  { label: "Mode", value: siteConfig.mode, icon: MonitorSmartphone },
];

const actionClass: Record<HeroAction["variant"], string> = {
  crimson:
    "border-[#A83242] bg-[#7D1D2B] text-white shadow-lg shadow-black/25 hover:bg-[#932334]",
  brown:
    "border-[#5A342B]/70 bg-[#2C1814]/85 text-white backdrop-blur-md hover:border-white/75 hover:bg-white hover:font-medium hover:text-[#241210] focus-visible:border-white/75 focus-visible:bg-white focus-visible:font-medium focus-visible:text-[#241210]",
  light:
    "border-white/75 bg-white text-[#241210] font-medium shadow-lg shadow-black/20 hover:bg-[#F7EFEA]",
};

const isExternal = photoGalleryHref.startsWith("http");

export function HeroSection() {
  return (
    <section className="flex min-h-svh flex-col bg-[#1D0F0E] lg:h-svh lg:min-h-[620px]">
      <div className="relative isolate flex flex-1 items-center overflow-hidden">
        {/* 1. Crossfading Campus & Event Background */}
        <HeroSlideshow slides={heroSlides} />

        {/* 2. Warm Espresso Brown & Crimson Gradient Wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-linear-to-r from-[#1D0F0E]/90 via-[#2A1513]/70 to-[#1D0F0E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_85%,rgba(125,29,43,0.32),transparent_55%)]"
        />

        <Container className="w-full max-w-none pt-16 pb-6 sm:pt-20 sm:pb-8 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Unbolded Left-to-Middle Typography, Metadata & CTAs */}
            <div className="lg:col-span-8 lg:-mt-2">
              {/* Eyebrow Pill */}
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E8C39E]/40 bg-[#3B1E19]/80 px-3.5 py-1.5 backdrop-blur-sm">
                <Award className="size-3.5 shrink-0 text-[#E8C39E]" />
                <span className="truncate text-[11px] font-medium tracking-[0.16em] text-[#F5DEC6] uppercase sm:text-xs">
                  {siteConfig.title}
                </span>
              </div>

              {/* Display Short Name + Main Title */}
              <h1 className="font-heading mt-3 font-normal tracking-tight">
                <span className="block text-3xl leading-[1.1] font-normal tracking-tight text-[#F3C69F] sm:text-4xl lg:text-[3rem]">
                  {siteConfig.shortName} {siteConfig.year}
                </span>
                <span className="mt-1.5 block text-2xl leading-[1.16] font-normal text-white sm:text-3xl xl:text-[2.65rem]">
                  {siteConfig.title}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-3 max-w-5xl text-base font-normal text-[#F5DEC6] sm:text-lg lg:text-xl">
                {siteConfig.subtitle}
              </p>

              {/* Description */}
              <p className="mt-2.5 max-w-5xl text-base leading-relaxed font-normal text-[#EFE3DA] sm:text-lg">
                {siteConfig.description}
              </p>

              {/* Metadata Cards (Date, Location, Mode) */}
              <dl className="mt-5 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
                {facts.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#2B1714]/80 p-3 backdrop-blur-md transition-colors hover:border-[#E8C39E]/45"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E8C39E]/30 bg-[#4A1B20]/80">
                      <Icon className="size-4 text-[#F3C69F]" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-medium tracking-[0.16em] text-[#DFC4B0] uppercase">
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

            {/* RIGHT COLUMN (DESKTOP): Editorial Staggered Gallery Collage */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="relative mx-auto max-w-sm">
                {/* Decorative Warm Border Accent */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-2xl border border-[#E8C39E]/25 bg-linear-to-br from-[#7D1D2B]/15 to-transparent"
                />

                <div className="relative grid grid-cols-2 gap-3.5">
                  {heroGalleryPreview.slice(0, 4).map((photo, idx) => (
                    <div
                      key={photo.src}
                      className={cn(
                        "group relative overflow-hidden rounded-xl border border-white/20 bg-[#2B1714] shadow-xl",
                        idx === 0 || idx === 3 ? "aspect-4/3" : "aspect-square",
                        idx === 1 && "translate-y-4",
                        idx === 2 && "-translate-y-2"
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 1280px) 20vw, 220px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#1D0F0E]/60 via-transparent to-transparent" />
                    </div>
                  ))}

                  {/* Floating Date Pill */}
                  <div className="pointer-events-none absolute top-1/2 -left-5 -translate-y-1/2 rounded-xl border border-[#E8C39E]/45 bg-[#2B1714]/95 px-3 py-2 text-center shadow-xl backdrop-blur-md">
                    <span className="block text-xs font-medium text-[#F3C69F]">
                      19–21
                    </span>
                    <span className="block text-[10px] font-normal tracking-wider text-white uppercase">
                      FEB 2027
                    </span>
                  </div>

                  {/* Photo Gallery Action Pill */}
                  <a
                    href={photoGalleryHref}
                    {...(isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#241210]/85 px-3 py-1.5 text-xs font-normal text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#E8C39E] hover:text-[#F3C69F]"
                  >
                    <Images className="size-3.5 text-[#F3C69F]" />
                    <span>Photo Gallery</span>
                  </a>
                </div>
              </div>
            </div>

            {/* MOBILE & TABLET GALLERY PREVIEW CARD */}
            <div className="lg:hidden">
              <a
                href={photoGalleryHref}
                {...(isExternal && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="group relative block overflow-hidden rounded-2xl border border-white/20 bg-[#2B1714] shadow-xl"
              >
                <div className="grid grid-cols-2 gap-1">
                  {heroGalleryPreview.slice(0, 2).map((photo) => (
                    <div key={photo.src} className="relative aspect-16/10">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-[#1D0F0E]/70 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#241210]/90 px-4 py-2 text-xs font-normal text-white shadow-lg backdrop-blur-md">
                    <Images className="size-4 text-[#F3C69F]" />
                    Photo Gallery
                  </span>
                </div>
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Partner & Conference Ticker */}
      <HeroMarquee />
    </section>
  );
}
