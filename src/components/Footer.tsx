"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useSite } from "@/components/LiveContent";

const conferenceLinks = [
  ["About ICONICA 2027", "/about/"],
  ["Call for Papers", "/call-for-papers/"],
  ["Guidelines for Submission", "/submission-guidelines/"],
  ["Important Dates", "/important-dates/"],
  ["Registration and Fee", "/registration/"],
  ["Activities at a Glance", "/programme/"],
];
const moreLinks = [
  ["Organising Committee", "/committee/"],
  ["Venue and Travel", "/venue/"],
  ["Call for Sponsors", "/sponsors/"],
  ["About IEEE", "/ieee/"],
  ["IEEE CIS", "/ieee-cis/"],
];

/** A column heading: small capitals with a short gold rule beneath. */
function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[0.7rem] font-medium tracking-[0.16em] text-white uppercase after:mt-2.5 after:block after:h-0.5 after:w-6 after:bg-gold">
      {children}
    </h2>
  );
}

/** The Department of Computer Science's LinkedIn and Instagram pages, shown beside the Centre for AI's. */
const csLinkedIn = "https://www.linkedin.com/in/christ-university-computer-science-cucs-958aaa299";
const csInstagram = "https://www.instagram.com/computer_science_bangalore/";

const socialButton =
  "inline-flex items-center gap-2.5 rounded-lg border border-white/15 px-3.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:border-gold/60 hover:text-gold";

const linkList = "grid gap-2.5 [&_a]:transition-colors";

/** The LinkedIn mark, drawn inline (the icon set carries no brand marks). */
function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** The Instagram mark, drawn inline. */
function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const { conference, contacts, media } = useSite();
  return (
    <footer className="relative overflow-hidden bg-deep text-[0.875rem] leading-[1.65] text-white/65 print:hidden [&_a]:no-underline">
      {/* A faint gold glow at the top edge, for depth. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(217,180,74,0.6),transparent)]"
        aria-hidden="true"
      />

      <div className="wrap grid grid-cols-[1.5fr_1fr_1fr_1.45fr] gap-x-[clamp(28px,4vw,56px)] gap-y-12 py-[clamp(44px,5vw,64px)] max-[1000px]:grid-cols-2 max-sm:grid-cols-1">
        {/* The organisers. */}
        <div>
          <Heading>Organised by</Heading>
          <div className="flex items-center gap-5">
            <img src={media("/images/christ-logo-white.png")} alt="CHRIST (Deemed to be University)" width={151} height={48} className="h-11 w-auto" />
            <span className="h-9 w-px bg-white/15" aria-hidden="true" />
            <img src={media("/images/ieee-logo-white.png")} alt="IEEE" width={75} height={42} className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-[24em]">
            {conference.organisers}, CHRIST (Deemed to be University), Bengaluru.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={conference.linkedin} target="_blank" rel="noopener" className={socialButton}>
              <LinkedInMark />
              Follow the Centre for AI
              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
            <a href={csLinkedIn} target="_blank" rel="noopener" className={socialButton}>
              <LinkedInMark />
              Follow Department of Computer Science
              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
            <a href={csInstagram} target="_blank" rel="noopener" className={socialButton}>
              <InstagramMark />
              Follow on Instagram
              <span className="sr-only"> the Department of Computer Science (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <nav aria-label="Conference">
          <Heading>Conference</Heading>
          <ul className={linkList}>
            {conferenceLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More">
          <Heading>More</Heading>
          <ul className={linkList}>
            {moreLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white/75 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={conference.proceedings2026} target="_blank" rel="noopener" className="text-white/75 hover:text-gold">
                ICONICA 2026 Proceedings
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <Heading>Contact</Heading>
          <ul className="grid gap-4 [&>li]:flex [&>li]:gap-3 [&>li>svg]:mt-[3px] [&>li>svg]:size-4 [&>li>svg]:shrink-0 [&>li>svg]:text-gold">
            <li>
              <Mail aria-hidden="true" />
              <a href={`mailto:${conference.email}`} className="font-medium text-white hover:text-gold">
                {conference.email}
              </a>
            </li>
            <li>
              <Phone aria-hidden="true" />
              <dl className="grid gap-1.5">
                {contacts.map(({ name, phone, tel }) => (
                  <div key={tel} className="flex flex-wrap gap-x-2">
                    <dt className="text-white/55">{name}</dt>
                    <dd>
                      <a href={`tel:${tel}`} className="text-white/90 tabular-nums hover:text-gold">
                        {phone}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <div>
                <address className="not-italic">
                  CHRIST (Deemed to be University), Dharmaram College Post, Hosur Road, Bengaluru 560029, Karnataka, India
                </address>
                <a
                  href={conference.directions}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] text-gold hover:text-white [&_svg]:size-3.5"
                >
                  <Navigation aria-hidden="true" /> Get directions
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/15">
        <div className="wrap relative flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[0.78rem] text-white/50">
          <p>© 2027 ICONICA · CHRIST (Deemed to be University), Bengaluru</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <p>
              Designed and developed by <Credit />
            </p>
            <a href="#top" className="group inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-gold">
              Back to top <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const profileLinks = [
  ["Portfolio", "https://adarshg.dev"],
  ["GitHub", "https://github.com/zs0c131y"],
  ["LinkedIn", "https://linkedin.com/in/adarshagupta"],
] as const;

/**
 * The site's credit: the name links to the portfolio, and hovering or focusing it opens a small profile card
 * above it with a photo, a line about the developer and where to find them.
 */
function Credit() {
  const [photoFailed, setPhotoFailed] = useState(false);
  return (
    <span className="group/credit relative inline-block max-[560px]:static">
      <a
        href="https://adarshg.dev"
        target="_blank"
        rel="noopener"
        aria-describedby="credit-card"
        className="font-medium text-white/85 no-underline! decoration-gold decoration-1 underline-offset-[3px] transition-colors group-hover/credit:text-white group-hover/credit:underline! focus-visible:text-white focus-visible:underline!"
      >
        Adarsh Gupta
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {/* pb-3 bridges the gap to the name, so the pointer can move onto the card without it closing. */}
      <span className="invisible absolute right-0 bottom-full z-50 pb-3 opacity-0 transition-[opacity,translate,visibility] duration-200 ease-out translate-y-1 group-hover/credit:visible group-hover/credit:translate-y-0 group-hover/credit:opacity-100 group-focus-within/credit:visible group-focus-within/credit:translate-y-0 group-focus-within/credit:opacity-100 max-[560px]:inset-x-4 max-[560px]:bottom-[calc(100%-1.25rem)]">
        <span
          id="credit-card"
          role="tooltip"
          className="block w-[23.5rem] overflow-hidden max-[560px]:w-full rounded-xl border border-white/15 bg-[#10204a] text-left shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)]"
        >
          <span className="block h-[3px] bg-[linear-gradient(90deg,var(--color-amber),var(--color-gold))]" aria-hidden="true" />
          <span className="flex items-center gap-3 px-4 pt-4">
            {/* The monogram sits under the photo and shows if the photo cannot load. The photo is served from the
                portfolio, so a new one there shows here too. */}
            <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-gold/50 bg-white/5 font-heading text-[1.1rem] tracking-[0.04em] text-gold">
              <span aria-hidden="true">AG</span>
              {photoFailed ? null : (
                <img
                  src="https://adarshg.dev/adarsh-small.webp"
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  onError={() => setPhotoFailed(true)}
                  className="absolute inset-0 size-full origin-[50%_30%] scale-[1.45] object-cover object-top"
                />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] leading-tight font-medium text-white">Adarsh Gupta</span>
              <span className="mt-0.5 block text-[0.74rem] leading-snug text-white/60">Software engineer · Bengaluru</span>
            </span>
          </span>
          <span className="block px-4 pt-3 text-[0.78rem] leading-relaxed text-white/75">
            MCA student at CHRIST and full-stack engineer. Designed and built this website.
          </span>
          <span className="mt-3.5 flex flex-wrap gap-1.5 border-t border-white/10 px-4 py-3">
            {profileLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[0.72rem] text-white/85 no-underline transition-colors hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:text-gold"
              >
                {label} <ArrowUpRight className="size-3" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <a
              href="mailto:hi@adarshg.dev"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[0.72rem] text-white/85 no-underline transition-colors hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:text-gold"
            >
              <Mail className="size-3" aria-hidden="true" /> Email
            </a>
          </span>
        </span>
      </span>
    </span>
  );
}
