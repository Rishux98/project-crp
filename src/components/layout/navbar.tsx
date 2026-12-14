import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { navLinks, registerLink } from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "hover:text-primary on-hero:text-[#F5DEC6] on-hero:hover:text-[#F3C69F] text-sm font-medium whitespace-nowrap text-gray-700 transition-colors 2xl:text-base";

export function Navbar() {
  return (
    <NavbarFrame
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        // Glassy light bar on standard pages
        "border-b border-gray-200/70 bg-white/75 backdrop-blur-md backdrop-saturate-150",
        // Glassy warm espresso gradient over hero
        "on-hero:border-white/10 on-hero:bg-[#1D0F0E]/70 on-hero:from-[#1D0F0E]/80 on-hero:via-[#2B1714]/65 on-hero:to-[#1D0F0E]/35 on-hero:bg-linear-to-b on-hero:backdrop-blur-md on-hero:backdrop-saturate-150"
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

        {/* Right actions: Desktop CTA + Mobile CTA & Drawer */}
        <div className="flex items-center gap-2.5">
          <Link
            href={registerLink.href}
            className="on-hero:border-[#A83242] on-hero:bg-[#7D1D2B]/90 on-hero:hover:bg-[#932334] bg-primary hover:bg-brand-hover hidden rounded-lg border border-transparent px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors xl:inline-flex"
          >
            {registerLink.label}
          </Link>

          <div className="flex items-center gap-2 xl:hidden">
            <MobileDrawer />
            <Link
              href={registerLink.href}
              className="on-hero:border-[#A83242] on-hero:bg-[#7D1D2B]/90 on-hero:hover:bg-[#932334] bg-primary hover:bg-brand-hover rounded-lg border border-transparent px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-colors sm:text-sm"
            >
              Register
            </Link>
          </div>
        </div>
      </Container>
    </NavbarFrame>
  );
}
