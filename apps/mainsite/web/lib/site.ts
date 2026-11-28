// Site-wide constants shared by the Navbar, Footer, and contact page so the
// chapter's canonical links live in exactly one place.

import { FOUNDERS } from "./media";

/** Signup lives on the portal app (portal.vesperp4.com), not the mainsite. */
export const PORTAL_SIGNUP_URL = "https://portal.vesperp4.com/signup";

// Organization facts that nonprofit verifiers (Google for Nonprofits) check
// against the IRS record for EIN 66-1127917: legal name, EIN, tax status,
// physical address, and the official domain. Keep the address in the IRS
// wording. They render in the footer of every page and on /contact, so a
// reviewer finds them wherever they land.
export const ORGANIZATION = {
  legalName: "VESPER P4",
  ein: "66-1127917",
  taxStatus: "501(c)(3) tax-exempt nonprofit",
  address: [
    "Polytechnic University of Puerto Rico",
    "ECECS Department",
    "377 Ponce de León Ave., Hato Rey",
    "San Juan, PR 00918",
  ],
  domain: "vesperp4.com",
} as const;

// Named founders instead of a shared inbox: verifiers treat a generic address
// (info@, contact@) as weak evidence that real people run the organization.
// Names and roles come from FOUNDERS in lib/media.ts.
const CONTACT_EMAILS: Record<string, string> = {
  "Axel G. Rivera Cruz": "axel.rivera.cruz@vesperp4.com",
  "David Palacios López": "david.palacios.lopez@vesperp4.com",
  "Jesiel J. Carro Luna": "jesiel.carro.luna@vesperp4.com",
  "Ramon L. Collazo Irizarry": "ramon.collazo.irizarry@vesperp4.com",
};

const CONTACT_ORDER = ["President", "Vice President", "Public Relations", "Founder"];

export const CONTACTS = FOUNDERS.filter((f) => f.name in CONTACT_EMAILS)
  .map((f) => ({ role: f.role, name: f.name, email: CONTACT_EMAILS[f.name] }))
  .sort((a, b) => CONTACT_ORDER.indexOf(a.role) - CONTACT_ORDER.indexOf(b.role));

// Discord invite is not public yet — the href stays a "#" placeholder until
// the chapter publishes it. Keep rendering the icon so the layout is ready.
export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vesperp4" },
  { label: "GitHub", href: "https://github.com/vesperp4" },
  { label: "Discord", href: "#" },
] as const;

export type SocialLabel = (typeof SOCIAL_LINKS)[number]["label"];
