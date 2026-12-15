// Someone delegates can contact directly, e.g. a convenor or the secretariat.
export interface ContactPerson {
  name: string;
  role: string;
  affiliation?: string;
  // Leave empty until confirmed; nothing is shown in their place.
  email?: string;
  phone?: string;
}
