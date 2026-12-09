import { placeholder, REAL } from "@/schemas/common";
import type { SiteConfig } from "@/schemas/site";

/**
 * Brand, contact and compliance settings. Business values here are placeholders
 * until the owner supplies real details. Anything flagged placeholder is never
 * emitted in structured data.
 */
export const site: SiteConfig = {
  name: "SKYMIG",
  legalName: "SKYMIG (legal entity name to confirm)",
  tagline: "Visas, travel and immigration, prepared properly.",
  description:
    "SKYMIG is an international visa, travel and immigration consultancy advising on visit visas, group tours, immigration and study visas.",
  foundedYear: 2015,
  contact: {
    phone: { label: "Main", display: "+00 000 000 0000", e164: "+000000000000" },
    whatsapp: { label: "WhatsApp", display: "+00 000 000 0009", e164: "+000000000009" },
    email: "hello@example.com",
    hours: "Monday to Friday, 09:00 to 18:00 (office local time)",
  },
  socials: [
    {
      network: "linkedin",
      url: "https://www.linkedin.com/",
      meta: placeholder("Replace with the real LinkedIn page URL."),
    },
    {
      network: "instagram",
      url: "https://www.instagram.com/",
      meta: placeholder("Replace with the real Instagram profile URL."),
    },
    {
      network: "facebook",
      url: "https://www.facebook.com/",
      meta: placeholder("Replace with the real Facebook page URL."),
    },
  ],
  registrations: [
    {
      body: "Regulatory body name",
      number: "Registration number",
      jurisdiction: "Jurisdiction",
      meta: placeholder("Add each real consultant or agent registration. Hidden until real."),
    },
  ],
  disclaimer: {
    title: "Important information",
    body: [
      "SKYMIG is a private consultancy. We are not a government agency and are not affiliated with any embassy, consulate or immigration authority.",
      "Visa, immigration and admission decisions are made solely by the relevant authorities and institutions. We cannot guarantee any outcome or processing time.",
      "Information on this website is general guidance and may change. It is not legal advice. Your requirements are confirmed during consultation.",
    ],
    meta: placeholder("Requires legal review before launch."),
  },
  meta: placeholder("Confirm legal entity name, tagline, founding year and contact details.", [
    "legalName",
    "tagline",
    "foundedYear",
    "contact",
  ]),
};

/** Brand name is owner-confirmed. */
export const brandMeta = REAL;

/** Absolute site URL for canonical links, sitemap and Open Graph. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

/** Year of the current build, injected by next.config.ts so pages stay static. */
export const buildYear = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || 2026;

/** Feature switches. Out-of-scope features stay absent rather than switched off. */
export const features = {
  floatingWhatsApp: true,
  analytics: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER
    ? process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER !== "none"
    : false,
  placeholderMarkers: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS === "true",
} as const;
