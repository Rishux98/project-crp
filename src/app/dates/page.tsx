import type { Metadata } from "next";

import { DatesSection } from "@/components/sections/dates/dates-section";

export const metadata: Metadata = {
  title: "Important Dates",
};

export default function DatesPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <DatesSection headingAs="h1" />
    </div>
  );
}
