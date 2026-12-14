import type { CommitteeGroup } from "@/types/committee";

// Organising committee as given in the conference brochure.
// Put square photos (.webp, ~400×400, < 150 KB) in public/images/committee/ and set `photo`.
export const committeeGroups: CommitteeGroup[] = [
  {
    title: "Patron",
    layout: "grid",
    members: [
      {
        name: "Prof. K. Umamaheswar Rao",
        role: "Patron",
        affiliation: "Director, NIT Rourkela",
      },
    ],
  },
  {
    title: "Conference Chairs",
    layout: "grid",
    members: [
      {
        name: "Prof. Kishanjit Kumar Khatua",
        role: "Conference Chair",
        affiliation: "NIT Rourkela",
      },
      {
        name: "Prof. Chittaranjan Patra",
        role: "Conference Chair",
        affiliation: "NIT Rourkela",
      },
    ],
  },
  {
    title: "Conveners",
    layout: "grid",
    members: [
      {
        name: "Prof. Rabi Narayan Behera",
        role: "Convener",
        affiliation: "NIT Rourkela",
      },
      {
        name: "Prof. Soukat Kumar Das",
        role: "Convener",
        affiliation: "NIT Rourkela",
      },
      {
        name: "Prof. Aditya Kumar Das",
        role: "Convener",
        affiliation: "NIT Rourkela",
      },
    ],
  },
];
