import { DatesTimeline } from "@/components/sections/dates/dates-timeline";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { importantDates } from "@/data/dates";

export function DatesSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="dates" className="pb-20 sm:pb-28">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Mark your calendar"
          title="Important"
          highlight="Dates"
          description="Key deadlines for authors and participants. All dates are in Indian Standard Time."
          as={headingAs}
        />

        <DatesTimeline items={importantDates} />
      </Container>
    </section>
  );
}
