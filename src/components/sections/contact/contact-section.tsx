import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { ContactForm } from "@/components/sections/contact/contact-form";
import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { contactIntro, contactPersons } from "@/data/contact";

const { contact } = siteConfig;

interface ContactChannel {
  label: string;
  icon: LucideIcon;
  lines: string[];
  href: string;
  copy?: string;
}

const channels: ContactChannel[] = [
  {
    label: "Email",
    icon: Mail,
    lines: [contact.email],
    href: `mailto:${contact.email}`,
    copy: contact.email,
  },
  // Shown only once a phone number is published.
  ...(contact.phone
    ? [
        {
          label: "Phone",
          icon: Phone,
          lines: [contact.phone],
          href: `tel:${contact.phone.replace(/\s/g, "")}`,
          copy: contact.phone,
        },
      ]
    : []),
  {
    label: "Website",
    icon: Globe,
    lines: [contact.website],
    href: `https://${contact.website}`,
  },
  {
    label: "Address",
    icon: MapPin,
    lines: contact.address,
    href: "/venue",
  },
];

const quickLinks = [
  { label: "Venue & travel", href: "/venue" },
  { label: "Registration", href: "/register" },
  { label: "Call for papers", href: "/#themes" },
];

export function ContactSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const GroupHeading = headingAs === "h1" ? "h2" : "h3";
  const CardHeading = headingAs === "h1" ? "h3" : "h4";

  return (
    <section id="contact" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact"
          highlight="Us"
          description={contactIntro}
          as={headingAs}
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="min-w-0 space-y-6 lg:col-span-3">
            {/* Contact channels */}
            <ul className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-1">
              {channels.map(({ label, icon: Icon, lines, href, copy }, i) => {
                const external = href.startsWith("http");
                return (
                  <li key={label} className="min-w-0">
                    <Reveal from="zoom" delay={i * 100} className="h-full">
                      <article className="group hover:border-primary/30 relative flex h-full items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-4 sm:p-5">
                        <span className="bg-primary/8 text-primary group-hover:bg-primary flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white">
                          <Icon className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <CardHeading className="text-xs font-medium tracking-[0.18em] text-gray-500 uppercase">
                            {label}
                          </CardHeading>
                          <a
                            href={href}
                            {...(external && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                            className="hover:text-primary mt-1 block text-sm leading-relaxed font-medium wrap-anywhere text-gray-900 transition-colors max-[359px]:text-xs"
                          >
                            {lines.map((line) => (
                              <span key={line} className="block">
                                {line}
                              </span>
                            ))}
                          </a>
                        </div>
                        {copy && (
                          <CopyButton
                            value={copy}
                            label={label}
                            className="shrink-0"
                          />
                        )}
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>

            {/* Contact persons */}
            <Reveal from="left">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                <GroupHeading className="flex items-center gap-3 text-xl font-semibold tracking-tight text-gray-900">
                  <span className="bg-primary/8 text-primary flex size-10 items-center justify-center rounded-lg">
                    <UserRound className="size-5" />
                  </span>
                  Contact Persons
                </GroupHeading>
                <ul className="mt-5 divide-y divide-gray-100">
                  {contactPersons.map(
                    ({ name, role, affiliation, email, phone }) => (
                      <li
                        key={name}
                        className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{name}</p>
                          <p className="text-brand-light text-xs font-medium tracking-wider uppercase">
                            {role}
                          </p>
                        </div>
                        {(affiliation || email || phone) && (
                          <div className="flex flex-col text-sm sm:items-end">
                            {affiliation && (
                              <span className="text-gray-500">
                                {affiliation}
                              </span>
                            )}
                            {email && (
                              <a
                                href={`mailto:${email}`}
                                className="text-primary wrap-anywhere hover:underline"
                              >
                                {email}
                              </a>
                            )}
                            {phone && (
                              <a
                                href={`tel:${phone.replace(/\s/g, "")}`}
                                className="text-gray-600 hover:underline"
                              >
                                {phone}
                              </a>
                            )}
                          </div>
                        )}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Write to us */}
          <Reveal from="right" delay={150} className="h-full lg:col-span-2">
            <div className="from-brand-deep via-primary to-brand-hover h-full rounded-2xl bg-linear-to-br p-5 text-white shadow-xl sm:p-8">
              <GroupHeading className="text-brand-light flex items-center gap-3 text-2xl font-semibold tracking-tight">
                <MessageSquareText className="size-6" />
                Write to Us
              </GroupHeading>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Send us a quick note and the organising team will get back to
                you.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>

        {/* Quick links */}
        <Reveal delay={100} className="mt-12">
          <nav
            aria-label="Helpful pages"
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <span className="text-sm text-gray-500">
              Looking for something?
            </span>
            {quickLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="group text-primary hover:border-primary/40 inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-colors"
              >
                {label}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
