import { placeholder } from "@/schemas/common";
import type { ManualStat } from "@/schemas/company";

/**
 * Hand-entered metrics only. Office, country, category, destination and
 * offering counts are derived in src/lib/stats.ts and must never appear here.
 * Years in operation derive from site.foundedYear.
 */
export const manualStats: ManualStat[] = [
  {
    key: "clients-advised",
    value: 9000,
    suffix: "+",
    label: "Clients advised",
    meta: placeholder(
      "Replace with a verified count of clients advised, with the date it was measured.",
    ),
  },
];
