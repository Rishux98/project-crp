"use client";
import { usePathname } from "next/navigation";
import { heroPaths } from "@/config/navigation";
import { cn } from "@/lib/utils";
export function NavbarFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const overHero = heroPaths.includes(pathname);

  return (
    <header
      data-over-hero={overHero ? "" : undefined}
      className={cn(className)}
    >
      {children}
    </header>
  );
}
