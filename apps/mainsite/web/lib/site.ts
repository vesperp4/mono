// Site-wide constants shared by the Navbar, Footer, and contact page so the
// chapter's canonical links live in exactly one place.

import { LEADERSHIP } from "./media";

/** Signup lives on the portal app (portal.vesperp4.com), not the mainsite. */
export const PORTAL_SIGNUP_URL = "https://portal.vesperp4.com/signup";

/** Marks a value the board still has to confirm. Grep for it before release. */
export const PENDING = "TBD";

// Organization facts that nonprofit verifiers (Google for Nonprofits) check
// against the registration: legal name, registration ID, physical address,
// and the official domain. They render in the footer of every page and on
// /contact, so a reviewer finds them wherever they land.
export const ORGANIZATION = {
  legalName: "VESPER P4",
  registration: { label: "Registration ID", value: `${PENDING}: registration number` },
  address: [
    "Polytechnic University of Puerto Rico",
    "ECECS Department",
    "377 Ave. Ponce de León",
    "San Juan, PR 00918",
  ],
  domain: "vesperp4.com",
} as const;

// Named officers instead of a shared inbox: verifiers treat a generic address
// (info@, contact@) as weak evidence that real people run the organization.
// Names come from LEADERSHIP, so a board rotation only touches lib/media.ts.
const CONTACT_EMAILS: Record<string, string> = {
  President: `${PENDING}.president@vesperp4.com`,
  Secretary: `${PENDING}.secretary@vesperp4.com`,
};

export const BOARD_CONTACTS = LEADERSHIP.filter((m) => m.role in CONTACT_EMAILS).map(
  (m) => ({ ...m, email: CONTACT_EMAILS[m.role] }),
);

// Discord invite is not public yet — the href stays a "#" placeholder until
// the chapter publishes it. Keep rendering the icon so the layout is ready.
export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vesperp4" },
  { label: "GitHub", href: "https://github.com/vesperp4" },
  { label: "Discord", href: "#" },
] as const;

export type SocialLabel = (typeof SOCIAL_LINKS)[number]["label"];
