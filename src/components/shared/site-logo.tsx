import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  className?: string;
  // Use "light" on dark backgrounds (e.g. the footer): the logos sit on a white card.
  tone?: "dark" | "light";
  // "compact": navbar size. "full": larger, for the footer.
  variant?: "compact" | "full";
}

// NIT Rourkela crest + the CRP SLOPE 2027 conference logo, side by side.
// Both logos have dark artwork: in the footer they sit on a white card.
export function SiteLogo({
  className,
  tone = "dark",
  variant = "compact",
}: SiteLogoProps) {
  const full = variant === "full";
  const crpHeight = full ? "h-16" : "h-12 sm:h-14";
  const crpAlt = `${siteConfig.shortName} ${siteConfig.year} — Resilient Practices in Slope Stability`;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.shortName} ${siteConfig.year} home`}
      className={cn(
        "flex shrink-0 items-center rounded-xl transition-colors duration-300",
        full ? "w-fit gap-3 px-3 py-2.5" : "gap-2.5 px-2 py-1 sm:gap-3",
        tone === "light" && "bg-white shadow-md",
        className
      )}
    >
      <Image
        src="/images/logos/nitrkl.webp"
        alt="National Institute of Technology Rourkela"
        width={64}
        height={62}
        loading="eager"
        className={cn("w-auto", full ? "h-14" : "h-11 sm:h-12")}
      />
      <span
        aria-hidden="true"
        className={cn(
          "on-hero:bg-white/40 w-px self-stretch bg-gray-300",
          full ? "my-2" : "my-1"
        )}
      />
      <Image
        src="/images/logos/crp-slope-2027.webp"
        alt={crpAlt}
        width={160}
        height={70}
        loading="eager"
        className={cn("on-hero:hidden w-auto", crpHeight)}
      />
      {/* Version for the dark hero: white "CRP SLOPE" lettering, richer colours */}
      {!full && (
        <Image
          src="/images/logos/crp-slope-2027-on-dark.webp"
          alt={crpAlt}
          width={160}
          height={70}
          loading="eager"
          className={cn("on-hero:block hidden w-auto", crpHeight)}
        />
      )}
    </Link>
  );
}
