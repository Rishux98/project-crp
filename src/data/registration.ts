import { siteConfig } from "@/config/site";
import type { FeeCategory, PaymentDetail } from "@/types/registration";

// Fees and notes as given in the conference brochure.
// TODO: add the bank details and the registration form link when available.

export const registrationIntro =
  "The conference is open to all in Civil Engineering, Mining Engineering and related disciplines, including faculty members from academia and research institutes, universities and colleges, industry professionals and students.";

export const feeCategories: FeeCategory[] = [
  {
    title: "Students",
    igsMember: { offline: "₹ 3,500", online: "₹ 2,500" },
    nonMember: { offline: "₹ 4,000", online: "₹ 3,000" },
  },
  {
    title: "Academic / Research Professionals",
    igsMember: { offline: "₹ 7,500", online: "₹ 5,500" },
    nonMember: { offline: "₹ 8,000", online: "₹ 6,000" },
  },
  {
    title: "Industry / Government Professionals",
    igsMember: { offline: "₹ 9,500", online: "₹ 7,500" },
    nonMember: { offline: "₹ 10,000", online: "₹ 8,000" },
  },
];

export const registrationNotes: string[] = [
  `Mode of participation: ${siteConfig.mode} — offline (in person at ${siteConfig.venue}) or online.`,
  "The registration fees (offline mode) include the conference kit, refreshments, working lunch and gala dinner during the conference.",
  "Lodging and boarding are not included in the registration fee.",
  "The registration fee includes GST.",
  "IGS member fees apply to members of the Indian Geotechnical Society.",
];

export const paymentDetails: PaymentDetail[] = [
  { label: "Account Name" },
  { label: "Account No.", copyable: true },
  { label: "Bank" },
  { label: "Branch" },
  { label: "IFSC Code", copyable: true },
  { label: "UPI ID", copyable: true },
];

// Link to the registration form (e.g. a Google Form). While null the button
// shows "Registration opens soon" and is disabled.
export const registrationFormUrl: string | null = null;
