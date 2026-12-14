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
    label: "Register Now",
    href: "/register",
    variant: "light",
  },
];

export const heroSlides: ImageSlide[] = [
  {
    src: "/images/hero/nit-main-building.webp",
    alt: "NIT Rourkela main building",
  },
  {
    src: "/images/hero/keynote.webp",
    alt: "Address at a conference held at NIT Rourkela",
  },
  {
    src: "/images/hero/group-photo.webp",
    alt: "Group photo of faculty and delegates",
  },
];

export const photoGalleryHref = "#";

export const heroMarqueeItems: string[] = [
  `Partner Society: ${siteConfig.partnerSociety.name}, ${siteConfig.partnerSociety.chapter}`,
  `${siteConfig.venue}`,
  `${siteConfig.shortName} ${siteConfig.year}`,
  `${siteConfig.title}`,
  `${siteConfig.organizer.department}, ${siteConfig.venue}`,
];
