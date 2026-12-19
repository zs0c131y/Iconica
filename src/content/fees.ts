// Registration fees for ICONICA 2027, hard-coded until they are managed from the Fees tab in the sheet again.
// Used by the Registration page and by the event's structured data on the home page.

export type Fee = { category: string; inr: number; gst: boolean; usd: number };

/** INR fees marked gst have GST added on top; USD fees are final. */
export const FEES: Fee[] = [
  { category: "IEEE Student Member", inr: 7000, gst: true, usd: 150 },
  { category: "Non-IEEE Student", inr: 8000, gst: true, usd: 200 },
  { category: "IEEE Professional Member", inr: 7500, gst: true, usd: 250 },
  { category: "Non-IEEE Professional", inr: 8500, gst: true, usd: 300 },
  { category: "Participant / Attendee (no paper)", inr: 2000, gst: false, usd: 100 },
];
