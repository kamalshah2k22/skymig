"use client";

import { useState } from "react";
import type { Office } from "@/schemas/office";
import { Flag } from "@/components/ui/Flag";
import { Tabs, tabPanelProps } from "@/components/ui/Tabs";
import { OfficeCard } from "./OfficeCard";

/** Home presence: country tabs filtering compact office cards. */
export function OfficeTabs({
  offices,
  countries,
  allLabel,
  label,
}: {
  offices: Office[];
  countries: Array<{ name: string; iso2: string }>;
  allLabel: string;
  label: string;
}) {
  const [value, setValue] = useState("all");
  const idBase = "presence";
  const shown = value === "all" ? offices : offices.filter((o) => o.country.iso2 === value);
  const items = [
    { id: "all", label: allLabel },
    ...countries.map((c) => ({
      id: c.iso2,
      label: (
        <>
          <Flag flag={c.iso2} />
          {c.name}
        </>
      ),
    })),
  ];
  return (
    <div>
      <Tabs items={items} value={value} onChange={setValue} label={label} idBase={idBase} />
      <div {...tabPanelProps(idBase, value)} className="mt-8 outline-none">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((o) => (
            <li key={o.slug}>
              <OfficeCard office={o} variant="presence" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
