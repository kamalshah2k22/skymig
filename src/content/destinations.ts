import { placeholder, type Meta } from "@/schemas/common";
import type { Destination } from "@/schemas/destination";

/**
 * Shared destination entities. Each offering references one of these by slug,
 * so a destination's name, flag, imagery and facts are defined exactly once.
 * Names and flags are confirmed structure. Summaries are placeholder copy.
 */
const copyMeta: Meta = placeholder("Owner to approve destination summary and facts.", [
  "summary",
  "facts",
]);

export const destinations: Destination[] = [
  {
    slug: "usa",
    name: "United States",
    inlineName: "the United States",
    flag: { type: "country", iso2: "US" },
    region: "north-america",
    summary:
      "Visits, study and long-term immigration, each with its own route and its own evidence.",
    image: { hero: "dest-usa", card: "dest-usa" },
    facts: [
      { label: "Capital", value: "Washington, D.C." },
      { label: "Currency", value: "US dollar (USD)" },
      { label: "Language", value: "English" },
    ],
    meta: copyMeta,
  },
  {
    slug: "uk",
    name: "United Kingdom",
    inlineName: "the United Kingdom",
    flag: { type: "country", iso2: "GB" },
    region: "europe",
    summary: "Short visits and university study, prepared to the standard UK caseworkers expect.",
    image: { hero: "dest-uk", card: "dest-uk" },
    facts: [
      { label: "Capital", value: "London" },
      { label: "Currency", value: "Pound sterling (GBP)" },
      { label: "Language", value: "English" },
    ],
    meta: copyMeta,
  },
  {
    slug: "canada",
    name: "Canada",
    inlineName: "Canada",
    flag: { type: "country", iso2: "CA" },
    region: "north-america",
    summary: "Temporary visits and permanent residence pathways, planned around your profile.",
    image: { hero: "dest-canada", card: "dest-canada" },
    facts: [
      { label: "Capital", value: "Ottawa" },
      { label: "Currency", value: "Canadian dollar (CAD)" },
      { label: "Languages", value: "English and French" },
    ],
    meta: copyMeta,
  },
  {
    slug: "schengen",
    name: "Schengen",
    inlineName: "the Schengen area",
    flag: { type: "area", label: "S" },
    region: "europe",
    summary: "One short-stay visa for travel across the participating European countries.",
    image: { hero: "dest-schengen", card: "dest-schengen" },
    facts: [
      { label: "Type of area", value: "Border-free travel zone" },
      { label: "Short stay", value: "Up to 90 days in any 180" },
      { label: "Apply to", value: "Your main destination country" },
    ],
    note: {
      title: "What the Schengen area is",
      paragraphs: [
        "The Schengen area is a group of European countries that have removed passport checks at their shared borders. A Schengen short-stay visa issued by one participating country generally allows travel across all of them.",
        "Short stays are limited to 90 days in any 180-day period. You normally apply to the country where you will spend the most time, or to the country you enter first if your time is split evenly.",
        "Schengen membership and EU membership are not the same thing. Some EU countries are outside the Schengen area and some non-EU countries are inside it. We confirm the current list and the right consulate for your trip during your consultation.",
      ],
      meta: placeholder("Requires legal review. Owner to confirm wording before launch."),
    },
    meta: copyMeta,
  },
  {
    slug: "australia",
    name: "Australia",
    inlineName: "Australia",
    flag: { type: "country", iso2: "AU" },
    region: "oceania",
    summary: "Visitor applications for holidays, family visits and short business trips.",
    image: { hero: "dest-australia", card: "dest-australia" },
    facts: [
      { label: "Capital", value: "Canberra" },
      { label: "Currency", value: "Australian dollar (AUD)" },
      { label: "Language", value: "English" },
    ],
    meta: copyMeta,
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    inlineName: "New Zealand",
    flag: { type: "country", iso2: "NZ" },
    region: "oceania",
    summary: "Visitor applications prepared with the detail New Zealand assessments ask for.",
    image: { hero: "dest-new-zealand", card: "dest-new-zealand" },
    facts: [
      { label: "Capital", value: "Wellington" },
      { label: "Currency", value: "New Zealand dollar (NZD)" },
      { label: "Languages", value: "English and Māori" },
    ],
    meta: copyMeta,
  },
  {
    slug: "azerbaijan",
    name: "Azerbaijan",
    inlineName: "Azerbaijan",
    flag: { type: "country", iso2: "AZ" },
    region: "caucasus",
    summary: "Baku's old city and Caspian coast, with mountain villages a short drive away.",
    image: { hero: "dest-azerbaijan", card: "dest-azerbaijan" },
    facts: [
      { label: "Capital", value: "Baku" },
      { label: "Currency", value: "Azerbaijani manat (AZN)" },
      { label: "Language", value: "Azerbaijani" },
    ],
    meta: copyMeta,
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    inlineName: "Malaysia",
    flag: { type: "country", iso2: "MY" },
    region: "southeast-asia",
    summary: "Kuala Lumpur, highland air and island beaches in one well-paced trip.",
    image: { hero: "dest-malaysia", card: "dest-malaysia" },
    facts: [
      { label: "Capital", value: "Kuala Lumpur" },
      { label: "Currency", value: "Malaysian ringgit (MYR)" },
      { label: "Language", value: "Malay" },
    ],
    meta: copyMeta,
  },
  {
    slug: "thailand",
    name: "Thailand",
    inlineName: "Thailand",
    flag: { type: "country", iso2: "TH" },
    region: "southeast-asia",
    summary: "Bangkok's temples and markets, then time on the southern coast.",
    image: { hero: "dest-thailand", card: "dest-thailand" },
    facts: [
      { label: "Capital", value: "Bangkok" },
      { label: "Currency", value: "Thai baht (THB)" },
      { label: "Language", value: "Thai" },
    ],
    meta: copyMeta,
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    inlineName: "Indonesia",
    flag: { type: "country", iso2: "ID" },
    region: "southeast-asia",
    summary: "Bali's terraces and coastline, planned at a pace that leaves room to rest.",
    image: { hero: "dest-indonesia", card: "dest-indonesia" },
    facts: [
      { label: "Main gateways", value: "Jakarta and Bali" },
      { label: "Currency", value: "Indonesian rupiah (IDR)" },
      { label: "Language", value: "Indonesian" },
    ],
    meta: copyMeta,
  },
];
