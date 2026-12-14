"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

import { heroPaths } from "@/config/navigation";
import { cn } from "@/lib/utils";

// How far the page must scroll before the navbar switches to the white bar.
const SCROLL_THRESHOLD = 24;

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;

// Sets `data-over-hero` (used by the `on-hero:` variant) only on hero pages
// while the page is at the top; once scrolled, the normal white navbar shows.
export function NavbarFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolled,
    () => false
  );
  const heroPage = heroPaths.includes(pathname);
  const overHero = heroPage && !scrolled;

  return (
    <header
      data-hero-page={heroPage ? "" : undefined}
      data-over-hero={overHero ? "" : undefined}
      className={cn(className)}
    >
      {children}
    </header>
  );
}
