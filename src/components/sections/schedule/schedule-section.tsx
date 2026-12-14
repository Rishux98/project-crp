import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

// The programme is not final yet, so the section is left blank on purpose.
// The tentative day-wise schedule is still in src/data/schedule.ts and the
// earlier version of this component is in git history.
export function ScheduleSection({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="schedule" className="pb-20 sm:pb-28">
      <Container className="max-w-5xl">
        <SectionHeading
          eyebrow="Programme"
          title="Conference"
          highlight="Schedule"
          as={headingAs}
        />
      </Container>
    </section>
  );
}
