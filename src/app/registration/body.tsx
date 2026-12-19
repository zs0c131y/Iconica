"use client";

import Link from "next/link";
import { btn, DataTable, Ext, Page, s, Title } from "@/components/blocks";
import { useSite } from "@/components/LiveContent";

// Fees are hard-coded below for now; payment details and the refund policy still come from Settings in the sheet.
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Registration fees for ICONICA 2027. INR fees marked gst have GST added on top. */
const FEES: { category: string; inr: number; gst: boolean; usd: number }[] = [
  { category: "IEEE Student Member", inr: 7000, gst: true, usd: 150 },
  { category: "Non-IEEE Student", inr: 8000, gst: true, usd: 200 },
  { category: "IEEE Professional Member", inr: 7500, gst: true, usd: 250 },
  { category: "Non-IEEE Professional", inr: 8500, gst: true, usd: 300 },
  { category: "Participant / Attendee (no paper)", inr: 2000, gst: false, usd: 100 },
];

/** The page itself, kept up to date from the sheet while it is open. */
export default function RegistrationBody() {
  const site = useSite();
  const { conference, registration } = site;
  return (
    <Page
      a="Registration"
      b="and Fee"
      section="authors"
      path="/registration/"
      intro="Registration categories, fees and payment instructions for ICONICA 2027."
    >
      <p>
        Authors whose papers are accepted should follow the registration instructions and deadlines announced by
        ICONICA 2027. Participants attending without presenting a paper should use the appropriate registration
        category.
      </p>
      <Title a="Registration" b="Fee Structure" />
      <DataTable
        head={["Registration category", "Indian delegates (INR)", "International delegates (USD)"]}
        rows={FEES.map((f) => ({
          key: f.category,
          cells: [f.category, `${inr.format(f.inr)}${f.gst ? " + GST" : ""}`, usd.format(f.usd)],
        }))}
      />
      {registration.open && registration.link ? (
        <p className={s.btns}>
          <a className={btn.primary} href={registration.link} target="_blank" rel="noopener">
            Register now
          </a>
        </p>
      ) : null}

      <Title a="Payment" b="Instructions" />
      <p>Use only payment instructions published through official ICONICA channels.</p>
      <dl className={s.defs}>
        <div>
          <dt>Indian delegates</dt>
          <dd className="whitespace-pre-line">
            {registration.indianPayment ||
              "Accepted payment methods, bank details, payment references and receipt-submission instructions will be published with the official registration announcement. Payment details to be announced."}
          </dd>
        </div>
        <div>
          <dt>International delegates</dt>
          <dd className="whitespace-pre-line">
            {registration.internationalPayment ||
              "Accepted international payment methods, currency, bank or wire-transfer details and any applicable transaction charges will be communicated by the organisers. Payment details to be announced."}
          </dd>
        </div>
      </dl>

      <Title a="Before You" b="Register" />
      <ul className={s.bullets}>
        <li>Confirm the correct category and eligibility requirements.</li>
        <li>Check whether registration is required for every accepted paper and whether an author must present it.</li>
        <li>Review the registration deadline, taxes, inclusions and any additional-page charges.</li>
        <li>Keep the payment receipt and submit any required proof through the official process.</li>
        <li>Check the policy for certificates, conference materials, meals and workshop access.</li>
      </ul>
      <h3 className={s.sub}>IEEE membership</h3>
      <p>
        The IEEE Student Member and IEEE Professional Member categories need valid IEEE membership. Registrants may
        be asked for their membership number or proof of membership. <Ext href="https://www.ieee.org/">Visit the IEEE website</Ext>
      </p>
      <h3 className={s.sub}>Refunds, cancellations and accommodation</h3>
      <p className="whitespace-pre-line">
        {registration.refundPolicy ||
          "The refund and cancellation policy, along with accommodation options for delegates, will be published on this page when registration opens."}{" "}
        For getting to the campus, see <Link href="/venue/">Venue and Travel</Link>.
      </p>

      <Title a="Registration" b="Queries" />
      <p>
        Email the organising team at <a href={`mailto:${conference.email}`}>{conference.email}</a> for assistance with
        registration categories, payment instructions or receipts. ICONICA 2027 will be held on {conference.dates} in
        Bengaluru, India.
      </p>
    </Page>
  );
}
