import { ArrowRight, CalendarClock, Info, Landmark } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { importantDates } from "@/data/dates";
import {
  feeCategories,
  paymentDetails,
  registrationFormUrl,
  registrationIntro,
  registrationNotes,
} from "@/data/registration";
import { cn } from "@/lib/utils";

const TBA = "To be announced";

const registrationDeadline = importantDates.find((d) =>
  d.title.toLowerCase().includes("last date of registration")
);

export function RegistrationSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  // Sub-headings sit one level below the section heading.
  const SubHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="registration" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Schedule & Registration"
          title="Important Dates &"
          highlight="Fees"
          description={registrationIntro}
          as={headingAs}
        />

        <div className="grid items-start gap-6 lg:grid-cols-5">
          {/* Important dates */}
          <Reveal from="left" className="min-w-0 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-sm">
                <caption className="sr-only">Important dates</caption>
                <thead className="bg-sand text-xs tracking-[0.14em] text-gray-500 uppercase">
                  <tr>
                    <th
                      scope="col"
                      className="px-3 py-4 text-left font-medium sm:px-5"
                    >
                      Information
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-left font-medium sm:px-5"
                    >
                      Dates
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {importantDates.map((d) => (
                    <tr
                      key={d.title}
                      className="hover:bg-primary/3 transition-colors"
                    >
                      <th
                        scope="row"
                        className="px-3 py-4 text-left font-normal text-gray-700 sm:px-5"
                      >
                        {d.title}
                      </th>
                      <td className="text-primary px-3 py-4 font-semibold min-[360px]:whitespace-nowrap sm:px-5">
                        {d.label}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Registration fees */}
          <Reveal from="right" delay={150} className="min-w-0 lg:col-span-3">
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-sm">
                <caption className="sr-only">Registration fees</caption>
                <thead className="bg-sand text-xs tracking-[0.14em] text-gray-500 uppercase">
                  <tr>
                    <th
                      scope="col"
                      className="hidden px-5 py-4 text-left font-medium sm:table-cell"
                    >
                      Category
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-left font-medium sm:px-5"
                    >
                      Membership
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center font-medium sm:px-5"
                    >
                      Offline
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-4 text-center font-medium sm:px-5"
                    >
                      Online
                    </th>
                  </tr>
                </thead>
                {feeCategories.map(({ title, igsMember, nonMember }) => (
                  <tbody
                    key={title}
                    className="hover:bg-primary/3 border-t border-gray-100 transition-colors"
                  >
                    {/* Phones: category on its own row, so the prices fit without scrolling */}
                    <tr className="sm:hidden">
                      <th
                        scope="rowgroup"
                        colSpan={3}
                        className="px-3 pt-4 pb-1 text-left font-semibold text-gray-900"
                      >
                        {title}
                      </th>
                    </tr>
                    {(
                      [
                        ["IGS Member", igsMember],
                        ["Non-IGS Member", nonMember],
                      ] as const
                    ).map(([membership, fees], i) => (
                      <tr key={membership}>
                        {i === 0 && (
                          <th
                            scope="rowgroup"
                            rowSpan={2}
                            className="hidden px-5 py-3.5 text-left align-middle font-medium text-gray-900 sm:table-cell"
                          >
                            {title}
                          </th>
                        )}
                        <td className="px-3 py-3 text-gray-600 sm:px-5 sm:py-3.5">
                          {membership}
                        </td>
                        <td className="text-primary px-3 py-3 text-center font-semibold whitespace-nowrap sm:px-5 sm:py-3.5">
                          {fees.offline}
                        </td>
                        <td className="text-primary px-3 py-3 text-center font-semibold whitespace-nowrap sm:px-5 sm:py-3.5">
                          {fees.online}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs text-gray-500">
              <span className="text-primary">•</span>
              Registration fees include GST. IGS = Indian Geotechnical Society.
            </p>
          </Reveal>
        </div>

        {/* Notes + payment details */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal from="left" className="h-full">
            <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
              <SubHeading className="flex items-center gap-3 text-xl font-semibold tracking-tight text-gray-900">
                <span className="bg-primary/8 text-primary flex size-10 items-center justify-center rounded-lg">
                  <Info className="size-5" />
                </span>
                Important Notes
              </SubHeading>
              <ul className="mt-6 space-y-3.5">
                {registrationNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-sm leading-relaxed text-gray-600"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-light mt-2 size-1.5 shrink-0 rounded-full"
                    />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal from="right" delay={150} className="h-full">
            <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
              <SubHeading className="flex items-center gap-3 text-xl font-semibold tracking-tight text-gray-900">
                <span className="bg-primary/8 text-primary flex size-10 items-center justify-center rounded-lg">
                  <Landmark className="size-5" />
                </span>
                Payment Details
              </SubHeading>
              <dl className="mt-6 divide-y divide-gray-100 text-sm">
                {paymentDetails.map(({ label, value, copyable }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="flex items-center gap-1 text-right">
                      {value ? (
                        <>
                          <span
                            className={cn(
                              "font-medium text-gray-900",
                              copyable && "font-mono"
                            )}
                          >
                            {value}
                          </span>
                          {copyable && (
                            <CopyButton value={value} label={label} />
                          )}
                        </>
                      ) : (
                        <span className="text-xs font-medium tracking-wide text-gray-400">
                          {TBA}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Call to action */}
        <Reveal delay={100} className="mt-16">
          <div className="from-primary to-brand-hover flex flex-col items-start justify-between gap-6 rounded-2xl bg-linear-to-r p-6 shadow-xl sm:p-10 md:flex-row md:items-center">
            <div>
              <SubHeading className="text-brand-light text-2xl font-semibold tracking-tight">
                Ready to register?
              </SubHeading>
              {registrationDeadline && (
                <p className="mt-2 flex items-start gap-2 text-white/90">
                  <CalendarClock className="text-brand-soft mt-0.5 size-5 shrink-0" />
                  <span>
                    Last date of registration:{" "}
                    <strong className="font-semibold whitespace-nowrap text-white">
                      {registrationDeadline.label}
                    </strong>
                  </span>
                </p>
              )}
            </div>
            {registrationFormUrl ? (
              <a
                href={registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-light text-rock hover:bg-brand-soft group inline-flex shrink-0 items-center gap-2 rounded-lg px-7 py-3.5 font-semibold shadow-md transition-colors"
              >
                Register Now
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <span className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 font-semibold text-white/80">
                Registration opens soon
              </span>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
