import { AboutSection } from "@/components/sections/about/about-section";
import { DatesSection } from "@/components/sections/dates/dates-section";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { ThemesSection } from "@/components/sections/themes/themes-section";
import { ScheduleSection } from "@/components/sections/schedule/schedule-section";
import { SpeakersSection } from "@/components/sections/speakers/speakers-section";
import { SponsorshipSection } from "@/components/sections/sponsorship/sponsorship-section";
import { CommitteeSection } from "@/components/sections/committee/committee-section";
import { PublicationsSection } from "@/components/sections/publications/publications-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ThemesSection />
      <DatesSection />
      <ScheduleSection />
      <SpeakersSection />
      <SponsorshipSection />
      <CommitteeSection />
      <PublicationsSection />
    </>
  );
}
