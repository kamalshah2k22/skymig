import { placeholder } from "@/schemas/common";
import type { Office } from "@/schemas/office";

/**
 * Placeholder offices. Every count on the site (offices, office countries,
 * regions) is derived from this list. Each office has its own phone number;
 * validation fails if two offices share one.
 */
const officeMeta = (city: string) =>
  placeholder(
    `Replace with the real ${city} office: address, phones, email, hours, coordinates and team contact.`,
    ["address", "phones", "email", "hours", "teamContact", "intro"],
  );

const weekHours = [
  { days: "Monday to Friday", time: "09:00 to 18:00" },
  { days: "Saturday", time: "10:00 to 14:00" },
];

const allCategories = ["visit-visa", "group-tours", "immigration", "study-visa"];

export const offices: Office[] = [
  {
    slug: "dubai",
    marker: { lat: 25.2, lng: 55.27 },
    city: "Dubai",
    country: { name: "United Arab Emirates", iso2: "AE" },
    region: "middle-east",
    role: "head",
    address: ["Address line placeholder", "District placeholder", "Dubai, United Arab Emirates"],
    phones: [
      { label: "Main", display: "+00 000 000 0001", e164: "+000000000001" },
      { label: "Consultations", display: "+00 000 000 0002", e164: "+000000000002" },
    ],
    email: "dubai@example.com",
    whatsapp: { label: "WhatsApp", display: "+00 000 000 0003", e164: "+000000000003" },
    hours: [
      { days: "Monday to Friday", time: "09:00 to 18:00" },
      { days: "Saturday", time: "10:00 to 15:00" },
    ],
    categories: allCategories,
    intro:
      "Our head office leads advice on every service category and coordinates the work of the regional offices.",
    teamContact: { name: "Name Surname", role: "Office Manager" },
    meta: officeMeta("Dubai"),
  },
  {
    slug: "abu-dhabi",
    marker: { lat: 24.45, lng: 54.38 },
    city: "Abu Dhabi",
    country: { name: "United Arab Emirates", iso2: "AE" },
    region: "middle-east",
    role: "branch",
    address: [
      "Address line placeholder",
      "District placeholder",
      "Abu Dhabi, United Arab Emirates",
    ],
    phones: [{ label: "Main", display: "+00 000 000 0011", e164: "+000000000011" }],
    email: "abudhabi@example.com",
    hours: weekHours,
    categories: ["visit-visa", "group-tours"],
    intro:
      "Visit visa and group tour advice for clients in Abu Dhabi, supported by the head office in Dubai.",
    teamContact: { name: "Name Surname", role: "Senior Adviser" },
    meta: officeMeta("Abu Dhabi"),
  },
  {
    slug: "lahore",
    marker: { lat: 31.55, lng: 74.34 },
    city: "Lahore",
    country: { name: "Pakistan", iso2: "PK" },
    region: "south-asia",
    role: "regional",
    address: ["Address line placeholder", "District placeholder", "Lahore, Pakistan"],
    phones: [
      { label: "Main", display: "+00 000 000 0021", e164: "+000000000021" },
      { label: "Students", display: "+00 000 000 0022", e164: "+000000000022" },
    ],
    email: "lahore@example.com",
    whatsapp: { label: "WhatsApp", display: "+00 000 000 0023", e164: "+000000000023" },
    hours: weekHours,
    categories: allCategories,
    intro: "Our regional office for South Asia, advising on every service category.",
    teamContact: { name: "Name Surname", role: "Regional Manager" },
    meta: officeMeta("Lahore"),
  },
  {
    slug: "karachi",
    marker: { lat: 24.86, lng: 67 },
    city: "Karachi",
    country: { name: "Pakistan", iso2: "PK" },
    region: "south-asia",
    role: "branch",
    address: ["Address line placeholder", "District placeholder", "Karachi, Pakistan"],
    phones: [{ label: "Main", display: "+00 000 000 0031", e164: "+000000000031" }],
    email: "karachi@example.com",
    hours: weekHours,
    categories: ["visit-visa", "group-tours", "study-visa"],
    intro: "Visit visa, group tour and study visa advice for clients in Karachi.",
    teamContact: { name: "Name Surname", role: "Senior Adviser" },
    meta: officeMeta("Karachi"),
  },
  {
    slug: "london",
    marker: { lat: 51.51, lng: -0.13 },
    city: "London",
    country: { name: "United Kingdom", iso2: "GB" },
    region: "europe",
    role: "regional",
    address: ["Address line placeholder", "District placeholder", "London, United Kingdom"],
    phones: [{ label: "Main", display: "+00 000 000 0041", e164: "+000000000041" }],
    email: "london@example.com",
    hours: [{ days: "Monday to Friday", time: "09:00 to 17:30" }],
    categories: ["visit-visa", "immigration", "study-visa"],
    intro: "Our regional office for Europe, advising on visit visas, immigration and study.",
    teamContact: { name: "Name Surname", role: "Regional Manager" },
    meta: officeMeta("London"),
  },
  {
    slug: "manchester",
    marker: { lat: 53.48, lng: -2.24 },
    city: "Manchester",
    country: { name: "United Kingdom", iso2: "GB" },
    region: "europe",
    role: "branch",
    address: ["Address line placeholder", "District placeholder", "Manchester, United Kingdom"],
    phones: [{ label: "Main", display: "+00 000 000 0051", e164: "+000000000051" }],
    email: "manchester@example.com",
    hours: [{ days: "Monday to Friday", time: "09:00 to 17:30" }],
    categories: ["visit-visa", "study-visa"],
    intro: "Visit visa and study visa advice for clients in the north of England.",
    teamContact: { name: "Name Surname", role: "Senior Adviser" },
    meta: officeMeta("Manchester"),
  },
];
