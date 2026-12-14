import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { navLinks } from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "hover:text-primary on-hero:text-[#F5DEC6] on-hero:hover:text-[#F3C69F] text-sm font-medium whitespace-nowrap text-gray-700 transition-colors 2xl:text-base";

export function Navbar() {
  return (
    <NavbarFrame
      className={cn(
        // Sticky on normal pages; fixed on hero pages so it floats over the photo
        "sticky top-0 z-40 w-full transition-[background-color,box-shadow] duration-300 data-hero-page:fixed",
        // Solid white bar on standard pages and once the hero is scrolled past
        "border-b border-gray-200/80 bg-white shadow-sm",
        // At the top of the hero: no background, just a faint shade for legibility
        "on-hero:border-transparent on-hero:bg-transparent on-hero:shadow-none on-hero:bg-linear-to-b on-hero:bg-origin-border on-hero:from-black/45 on-hero:to-transparent"
      )}
    >
      <Container className="flex h-20 max-w-none items-center justify-between gap-4 lg:px-8">
        <SiteLogo />

        {/* Desktop menu */}
        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.href} className="group/dropdown relative">
                <Link
                  href={link.href}
                  className={cn(linkClass, "flex items-center gap-1")}
                >
                  {link.label}
                  <ChevronDown className="size-3.5 transition-transform duration-200 group-focus-within/dropdown:rotate-180 group-hover/dropdown:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within/dropdown:visible group-focus-within/dropdown:translate-y-0 group-focus-within/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100">
                  <ul className="min-w-48 overflow-hidden rounded-xl border border-[#E8C39E]/20 bg-[#2B1714]/85 p-1.5 shadow-xl backdrop-blur-lg">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm whitespace-nowrap text-[#F5DEC6] transition-colors hover:bg-white/10 hover:text-[#F3C69F] focus-visible:bg-white/10"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile / tablet menu */}
        <div className="xl:hidden">
          <MobileDrawer />
        </div>
      </Container>
    </NavbarFrame>
  );
}
