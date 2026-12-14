// Fees for one membership type, as shown, e.g. "₹ 3,500".
export interface FeeAmounts {
  offline: string;
  online: string;
}

export interface FeeCategory {
  title: string;
  // Indian Geotechnical Society members and non-members pay different fees.
  igsMember: FeeAmounts;
  nonMember: FeeAmounts;
}

export interface PaymentDetail {
  label: string;
  // Shown "To be announced" while missing.
  value?: string;
  // Show a copy-to-clipboard button (account number, IFSC, UPI ID...).
  copyable?: boolean;
}
