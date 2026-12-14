import { Building2, Hotel } from "lucide-react";

import type { AccommodationOption } from "@/types/accommodation";

export const accommodationIntro =
  "Stay options on campus and in Rourkela city for delegates attending the conference.";

// TODO: draft text — confirm availability, tariffs and booking process.
export const accommodationOptions: AccommodationOption[] = [
  {
    title: "Institute Guest House",
    tag: "On campus",
    location: "NIT Rourkela Campus",
    icon: Building2,
    description:
      "A limited number of rooms are available in the Institute Guest House on a sharing basis.",
    details: [
      { label: "Distance to venue", value: "Walking distance" },
      { label: "Tariff" },
      { label: "Booking", value: "Through the organising committee" },
    ],
  },
  {
    title: "Nearby Hotels",
    tag: "In the city",
    location: "Rourkela City",
    icon: Hotel,
    description:
      "Some good hotels are available in the city, which can be booked in advance under prior confirmation/intimation.",
    details: [
      { label: "Distance to venue", value: "≈ 5–10 km" },
      { label: "Tariff", value: "Varies by hotel" },
      { label: "Booking", value: "Directly with the hotel" },
    ],
  },
];

export const accommodationNote =
  "Accommodation is not included in the registration fee. Participants are requested to make their own arrangements. For assistance, contact the organising committee.";
