import { placeholder } from "@/schemas/common";
import type { Milestone } from "@/schemas/company";

/**
 * Placeholder milestones. The first milestone's year must equal site.foundedYear;
 * validation enforces this so the timeline and the "years" stat never disagree.
 */
const m = placeholder("Replace with the real year and milestone.", ["year", "title", "body"]);

export const timeline: Milestone[] = [
  {
    year: 2015,
    title: "Founded in Dubai",
    body: "SKYMIG opens with a small team advising on visit visas.",
    meta: m,
  },
  {
    year: 2017,
    title: "First regional office",
    body: "Lahore opens to serve clients across South Asia.",
    meta: m,
  },
  {
    year: 2019,
    title: "Group tours begin",
    body: "The first escorted departures, with visas and travel arranged together.",
    meta: m,
  },
  {
    year: 2021,
    title: "Study visa practice",
    body: "A dedicated team for university admissions and student visas.",
    meta: m,
  },
  { year: 2022, title: "Europe", body: "London opens as the regional office for Europe.", meta: m },
  {
    year: 2024,
    title: "Immigration and growth",
    body: "Immigration advice for Canada and the United States, and new offices in Abu Dhabi, Karachi and Manchester.",
    meta: m,
  },
];
