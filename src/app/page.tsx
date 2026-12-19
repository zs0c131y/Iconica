import { existsSync } from "node:fs";
import { join } from "node:path";
import { FEES } from "@/content/fees";
import { conference, setting, tracks } from "@/content/site";
import { abs, jsonLd, shareImage, siteDescription } from "@/lib/seo";
import HomeBody from "./body";

// The conference as an event, so that search engines can show its dates and venue.
const eventData = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": abs("/#event"),
  name: `${conference.short}: ${conference.edition} ${conference.title}`,
  alternateName: conference.short,
  description: siteDescription,
  url: abs("/"),
  image: [abs(shareImage.url)],
  startDate: conference.start.slice(0, 10),
  endDate: setting("conference.end"),
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "en",
  location: {
    "@type": "Place",
    name: "CHRIST (Deemed to be University)",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dharmaram College Post, Hosur Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560029",
      addressCountry: "IN",
    },
  },
  // One offer per registration category and currency. Indian fees are before GST.
  offers: FEES.flatMap((f) =>
    (
      [
        ["INR", f.inr, !f.gst],
        ["USD", f.usd, true],
      ] as const
    ).map(([currency, price, taxIncluded]) => ({
      "@type": "Offer",
      name: `${f.category} (${currency === "INR" ? "Indian delegates" : "international delegates"})`,
      category: f.category,
      url: abs("/registration/"),
      price,
      priceCurrency: currency,
      priceSpecification: { "@type": "PriceSpecification", price, priceCurrency: currency, valueAddedTaxIncluded: taxIncluded },
    })),
  ),
  organizer: {
    "@type": "Organization",
    name: `${conference.organisers}, CHRIST (Deemed to be University)`,
    url: abs("/"),
    parentOrganization: { "@id": abs("/#organizer") },
  },
  about: tracks,
};

// A photograph from the previous edition, shown beside the About text. The page is built with or
// without it: save the picture as public/images/iconica-2026.jpg and it appears at the next build.
const lastEdition = "/images/iconica-2026.jpg";
const hasLastEdition = existsSync(join(process.cwd(), "public", lastEdition));

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(eventData)} />
      <HomeBody lastEdition={hasLastEdition ? lastEdition : null} />
    </>
  );
}
