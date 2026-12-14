import { siteConfig } from "@/config/site";
import { submissionFormUrl } from "@/data/submission";
import type { HeroAction } from "@/types/hero";
import type { ImageSlide } from "@/types/media";

export const heroActions: HeroAction[] = [
  {
    label: "Paper Submission",
    href: "/submission",
    variant: "crimson",
    live: submissionFormUrl !== null,
  },
  {
    label: "Conference Schedule",
    href: "/schedule",
    variant: "brown",
  },
  {
    label: "Register Now",
    href: "/register",
    variant: "light",
  },
];

export const heroSlides: ImageSlide[] = [
  {
    src: "/images/hero/campus.webp",
    alt: "NIT Rourkela main administrative building",
  },
  {
    src: "/images/hero/event.webp",
    alt: "Keynote address at NIT Rourkela",
  },
  {
    src: "/images/hero/delegates.webp",
    alt: "Geotechnical slope stability field survey",
  },
  {
    src: "/images/hero/image.png",
    alt: "Conference delegates and faculty group photo",
  },
  {
    src: "/images/hero/session.webp",
    alt: "Technical session in the auditorium",
  },
];

export const heroGalleryPreview: ImageSlide[] = heroSlides.slice(1, 5);

export const photoGalleryHref = "#";

export const heroMarqueeItems: string[] = [
  `Partner Society: ${siteConfig.partnerSociety.name}, ${siteConfig.partnerSociety.chapter}`,
  `${siteConfig.venue}`,
  `${siteConfig.shortName} ${siteConfig.year}`,
  `${siteConfig.title}`,
  `${siteConfig.organizer.department}, ${siteConfig.venue}`,
];
