import {
  ClipboardList,
  Download,
  FileText,
  SquareArrowOutUpRight,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { importantDates } from "@/data/dates";
import {
  submissionFormUrl,
  submissionGuidelines,
  submissionIntro,
  submissionSteps,
  submissionTemplateUrl,
} from "@/data/submission";

// Google Forms shows a clean, frameless version when `embedded=true` is set.
function toEmbedUrl(url: string) {
  const embed = new URL(url);
  embed.searchParams.set("embedded", "true");
  return embed.toString();
}

// Deadlines that matter to authors (everything before registration).
const authorDates = importantDates.filter(
  (d) => !/registration|^conference$/i.test(d.title)
);

export function SubmissionSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const SubHeading = headingAs === "h1" ? "h2" : "h3";

  return (
    <section id="submission" className="pb-20 sm:pb-28">
      <Container className="max-w-6xl">
        <SectionHeading
          eyebrow="Call for Papers"
          title="Abstract"
          highlight="Submission"
          description={submissionIntro}
          as={headingAs}
        />

        {/* Steps */}
        <ol className="mx-auto mb-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {submissionSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal
                from="zoom"
                delay={i * 120}
                className="flex h-full items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <span className="bg-primary flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-gray-900">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* Sidebar: deadlines + guidelines (sticks while the form scrolls) */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <Reveal from="left">
              <div className="from-brand-deep via-primary to-brand-hover rounded-2xl bg-linear-to-br p-6 text-white shadow-xl">
                <SubHeading className="text-brand-light text-lg font-semibold tracking-tight">
                  Key Deadlines
                </SubHeading>
                <ul className="mt-4 space-y-3">
                  {authorDates.map((d) => (
                    <li
                      key={d.title}
                      className="border-brand-light/50 border-l-2 pl-3"
                    >
                      <p className="text-sm text-white/75">{d.title}</p>
                      <p className="font-semibold">{d.label}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal from="left" delay={120}>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <SubHeading className="flex items-center gap-2 text-lg font-semibold tracking-tight text-gray-900">
                  <FileText className="text-primary size-5" />
                  Guidelines
                </SubHeading>
                <ul className="mt-4 space-y-3">
                  {submissionGuidelines.map((g) => (
                    <li
                      key={g}
                      className="flex gap-3 text-sm leading-relaxed text-gray-600"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-light mt-2 size-1.5 shrink-0 rounded-full"
                      />
                      {g}
                    </li>
                  ))}
                </ul>
                {submissionTemplateUrl ? (
                  <a
                    href={submissionTemplateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-primary/30 text-primary hover:bg-primary/5 mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    <Download className="size-4" />
                    Download Template
                  </a>
                ) : (
                  <p className="mt-5 rounded-lg bg-gray-50 px-4 py-2.5 text-center text-xs font-medium text-gray-400">
                    Template coming soon
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Google Form */}
          <Reveal from="right" delay={150} className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-6 py-4">
                <SubHeading className="flex items-center gap-2 text-lg font-semibold tracking-tight text-gray-900">
                  <ClipboardList className="text-primary size-5" />
                  Submission Form
                </SubHeading>
                {submissionFormUrl && (
                  <a
                    href={submissionFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                  >
                    Open in a new tab
                    <SquareArrowOutUpRight className="size-3.5" />
                  </a>
                )}
              </div>

              {submissionFormUrl ? (
                <iframe
                  src={toEmbedUrl(submissionFormUrl)}
                  title="Abstract submission form"
                  loading="lazy"
                  className="block h-[1200px] w-full border-0"
                >
                  Loading…
                </iframe>
              ) : (
                <div className="flex min-h-96 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
                  <span className="bg-primary/8 text-primary flex size-16 items-center justify-center rounded-2xl">
                    <ClipboardList className="size-8" />
                  </span>
                  <p className="text-xl font-semibold text-gray-900">
                    Submission form opens soon
                  </p>
                  <p className="max-w-md text-sm leading-relaxed text-gray-600">
                    The online form will appear here once submissions open.
                    Meanwhile, prepare your abstract using the guidelines.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
