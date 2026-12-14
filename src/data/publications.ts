import type { PublicationOutlet } from "@/types/publications";

// From the conference brochure: publishers are still being finalised.
// TODO: when confirmed, set the badge (e.g. "Springer") and add cover images
// to public/images/publications/.
export const publicationOutlets: PublicationOutlet[] = [
  {
    title: "Book Chapters",
    badge: "Publisher to be announced",
    mention: "book chapters",
    coverKicker: "Book Chapters from the",
  },
  {
    title: "Conference Proceedings",
    badge: "Publisher to be announced",
    mention: "conference proceedings",
    coverKicker: "Proceedings of the",
  },
  {
    title: "Journal Special Issue",
    badge: "Journal to be announced",
    mention: "a journal special issue",
    coverKicker: "Special Issue",
  },
];

// Sentence above the cards; the outlets' `mention`s are inserted (highlighted) at the end.
export const publicationsStatement = {
  before: "The Organising Committee is in contact with possible publishers for",
  // Starts with the punctuation that ends the list of outlets.
  after: ". Updates will be shared soon.",
};
