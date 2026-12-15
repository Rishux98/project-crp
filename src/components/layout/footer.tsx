import Link from "next/link";
import {
  ArrowUp,
  Globe2,
  Mail,
  MapPin,
  Phone,
  SquareArrowOutUpRight,
} from "lucide-react";

import { SiteLogo } from "@/components/shared/site-logo";
import { footerLinkGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { venueInfo, venueMapUrls } from "@/data/venue";

const headingClass =
  "text-brand-soft mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.12em] whitespace-nowrap uppercase sm:tracking-[0.18em] md:tracking-[0.12em] xl:tracking-[0.14em] after:bg-brand-light/40 after:h-px after:w-8";
const iconClass = "text-brand-light size-4 shrink-0";

export function Footer() {
  const { contact, organizer, partnerSociety } = siteConfig;

  return (
    <footer className="bg-rock relative text-gray-300">
      {/* Maroon-to-gold accent along the top edge */}
      <div
        aria-hidden="true"
        className="from-primary via-brand-light to-primary h-1 bg-linear-to-r"
      />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-12 xl:gap-8">
          {/* Brand */}
          <div className="space-y-5 xl:col-span-3">
            <SiteLogo tone="light" variant="full" />
            <div className="border-brand-light/60 border-l-2 pl-3 text-sm leading-relaxed">
              <p className="text-white">{organizer.department}</p>
              <p className="text-gray-400">{organizer.institute}</p>
              <p className="mt-2 text-xs text-gray-500">
                In association with the {partnerSociety.chapter},{" "}
                {partnerSociety.name}
              </p>
            </div>
          </div>

          {/* Link groups, side by side */}
          <div className="grid grid-cols-2 gap-6 xl:col-span-3">
            {footerLinkGroups.map((group) => (
              <div key={group.title}>
                <h2 className={headingClass}>{group.title}</h2>
                <ul className="space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-brand-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Location map */}
          <div className="xl:col-span-3">
            <h2 className={headingClass}>Location Map</h2>
            <div className="relative h-48 overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
              <iframe
                src={venueMapUrls.embed}
                title={`Map showing ${venueInfo.name}, ${venueInfo.institute}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
              <a
                href={venueMapUrls.open}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary absolute top-2 left-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium shadow-md transition-colors hover:bg-gray-100"
              >
                Open in Maps
                <SquareArrowOutUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="xl:col-span-3">
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className={`${iconClass} mt-0.5`} />
                <address className="not-italic">
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Mail className={iconClass} />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-brand-light break-all transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              {contact.phone && (
                <li className="flex items-center gap-3">
                  <Phone className={iconClass} />
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="hover:text-brand-light transition-colors"
                  >
                    {contact.phone}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3">
                <Globe2 className={iconClass} />
                <span className="break-all">{contact.website}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:text-sm">
          <p className="text-center sm:text-left">
            &copy; {siteConfig.year} {siteConfig.shortName} |{" "}
            {organizer.institute}. All rights reserved.
          </p>
          <a
            href="#"
            aria-label="Back to top"
            className="hover:bg-primary hover:border-primary flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
