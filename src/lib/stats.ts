import { content } from "@/content";
import { buildYear } from "@/config/site";
import type { Meta } from "@/schemas/common";

/**
 * Site-wide figures. Counts are derived from content so they can never
 * contradict each other. Hand-entered metrics come from src/content/stats.ts.
 */
export type Stat = { key: string; value: number; suffix?: string; label: string; meta: Meta };

export function getCounts() {
  const officeCountries = new Set(content.offices.map((o) => o.country.iso2));
  const regions = new Set(content.offices.map((o) => o.region));
  return {
    offices: content.offices.length,
    officeCountries: officeCountries.size,
    officeRegions: regions.size,
    categories: content.categories.length,
    destinations: content.destinations.length,
    offerings: content.offerings.length,
    yearsOperating: buildYear - content.site.foundedYear,
  };
}

/** The ordered set shown in the stats band. */
export async function getStats(): Promise<Stat[]> {
  const c = getCounts();
  const officeMeta: Meta = content.offices.some((o) => o.meta.placeholder)
    ? { placeholder: true, note: "Derived from placeholder offices." }
    : { placeholder: false };
  const yearsMeta: Meta = content.site.meta.fields?.includes("foundedYear")
    ? { placeholder: true, note: "Derived from placeholder site.foundedYear." }
    : { placeholder: false };
  return [
    { key: "years", value: c.yearsOperating, label: "Years advising clients", meta: yearsMeta },
    { key: "offices", value: c.offices, label: "Offices", meta: officeMeta },
    {
      key: "office-countries",
      value: c.officeCountries,
      label: "Countries with an office",
      meta: officeMeta,
    },
    {
      key: "destinations",
      value: c.destinations,
      label: "Destinations advised on",
      meta: { placeholder: false },
    },
    ...content.manualStats,
  ];
}
