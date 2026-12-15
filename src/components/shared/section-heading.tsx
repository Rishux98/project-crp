import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  // Small letter-spaced label above the heading, e.g. "Call for Papers".
  eyebrow: string;
  // Plain part of the heading, e.g. "Conference".
  title: string;
  // Part shown in the maroon-to-gold gradient, e.g. "Themes".
  highlight: string;
  description?: string;
  className?: string;
  // Heading level; use "h1" when it is the main heading of a page.
  as?: "h1" | "h2";
}

// Centred section heading used across the site: eyebrow, two-tone title,
// accent bar and an optional intro line. Fades up when scrolled into view.
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mx-auto mb-14 max-w-3xl text-center", className)}>
      <p className="text-primary flex items-center justify-center gap-3 text-xs font-medium tracking-[0.18em] uppercase sm:text-sm sm:tracking-[0.25em]">
        <span className="bg-brand-light h-px w-10" />
        <span className="whitespace-nowrap">{eyebrow}</span>
        <span className="bg-brand-light h-px w-10" />
      </p>
      <Heading className="mt-4 text-4xl leading-tight font-light tracking-tight text-gray-800 sm:text-5xl">
        {title}{" "}
        <span className="from-primary to-brand-light bg-linear-to-r bg-clip-text font-semibold text-transparent">
          {highlight}
        </span>
      </Heading>
      <span
        aria-hidden="true"
        className="from-primary to-brand-light mx-auto mt-5 block h-1 w-24 rounded-full bg-linear-to-r"
      />
      {description && (
        <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
