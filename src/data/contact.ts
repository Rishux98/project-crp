import type { ContactPerson } from "@/types/contact";

export const contactIntro =
  "Questions about papers, registration, sponsorship or travel? Get in touch with the organising team — we are happy to help.";

// The conveners, as listed in src/data/committee.ts.
// TODO: add `email` and `phone` once each convener confirms them.
export const contactPersons: ContactPerson[] = [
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
];

// Subjects offered in the "Write to us" form.
export const contactSubjects: string[] = [
  "General enquiry",
  "Paper submission",
  "Registration & payment",
  "Sponsorship",
  "Travel & accommodation",
];
