import type { NavLink } from "@/types/navigation";

export interface AboutContent {
  eyebrow: string;
  // Full heading (for reference/SEO); rendered as prefix + highlighted part.
  heading: string;
  headingPrefix: string;
  headingHighlight: string;
  paragraphs: string[];
  primaryAction: NavLink;
  secondaryAction: NavLink;
}

export interface InstitutionContent {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  // Shown large above the photo
  name: string;
  nameCaption: string;
  paragraphs: string[];
  image: { src: string; alt: string };
  action: NavLink;
}

export interface DepartmentHighlight {
  name: string;
  description: string;
  action: NavLink;
}
