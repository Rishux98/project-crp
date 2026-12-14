import type { SubmissionStep } from "@/types/submission";

export const submissionIntro =
  "Submit your extended abstract through the online form below. Academicians, researchers and practising professionals are invited to submit on the conference themes and related topics.";

// TODO: paste the Google Form link here when it is ready, e.g.
// "https://docs.google.com/forms/d/e/XXXX/viewform". It is embedded on the page
// automatically (and also offered as "Open in a new tab"). While null, a
// "form opens soon" placeholder is shown.
export const submissionFormUrl: string | null = null;

// TODO: link to the paper/abstract template (e.g. a Google Drive .docx) when available.
export const submissionTemplateUrl: string | null = null;

export const submissionSteps: SubmissionStep[] = [
  {
    title: "Prepare your extended abstract",
    description: "Write it in English using the conference template.",
  },
  {
    title: "Fill the form",
    description: "Enter author details, choose a theme and upload the file.",
  },
  {
    title: "Get confirmation",
    description: "You will receive an email once the form is submitted.",
  },
];

// TODO: add formatting rules (length, template) once the committee shares them.
export const submissionGuidelines: string[] = [
  "Academicians, researchers and practising professionals are invited to submit extended abstracts on the conference themes and related topics.",
  "Choose the conference theme that best matches your work in the form.",
  "Authors will be informed about the acceptance of their extended abstract by the announced date.",
];
