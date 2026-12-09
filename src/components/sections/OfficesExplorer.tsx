"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Office } from "@/schemas/office";
import { officesCopy } from "@/content/copy/offices";
import { Flag } from "@/components/ui/Flag";
import { Tabs, tabPanelProps } from "@/components/ui/Tabs";
import { cn } from "@/lib/cn";
import { OfficeGrid } from "./OfficeGrid";

const t = officesCopy.index;

/**
 * Country filter and cards/list toggle for the Offices index. State lives in the
 * URL (?country=ae&view=list) so filters are shareable. Render inside <Suspense>
 * with <OfficeGrid> as the fallback, so the static HTML lists every office.
 */
export function OfficesExplorer({
  offices,
  countries,
}: {
  offices: Office[];
  countries: Array<{ name: string; iso2: string }>;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const countryParam = params.get("country")?.toUpperCase();
  const country = countries.some((c) => c.iso2 === countryParam) ? countryParam! : "all";
  const view = params.get("view") === "list" ? "list" : "cards";

  const update = (next: { country?: string; view?: string }) => {
    const q = new URLSearchParams(params.toString());
    const nextCountry = next.country ?? country;
    const nextView = next.view ?? view;
    if (nextCountry === "all") q.delete("country");
    else q.set("country", nextCountry.toLowerCase());
    if (nextView === "cards") q.delete("view");
    else q.set("view", nextView);
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const shown = country === "all" ? offices : offices.filter((o) => o.country.iso2 === country);
  const idBase = "offices";

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Tabs
          idBase={idBase}
          label={t.filterLabel}
          value={country}
          onChange={(v) => update({ country: v })}
          className="md:flex-1"
          items={[
            { id: "all", label: t.allLabel },
            ...countries.map((c) => ({
              id: c.iso2,
              label: (
                <>
                  <Flag flag={c.iso2} />
                  {c.name}
                </>
              ),
            })),
          ]}
        />
        <div
          role="group"
          aria-label={t.viewLabel}
          className="flex shrink-0 gap-1 rounded-md border border-line p-1"
        >
          {(["cards", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => update({ view: v })}
              className={cn(
                "min-h-9 rounded-sm px-3 text-small font-semibold transition-colors",
                view === v ? "bg-ink text-white" : "text-muted hover:text-ink",
              )}
            >
              {v === "cards" ? t.viewCards : t.viewList}
            </button>
          ))}
        </div>
      </div>
      <p role="status" aria-live="polite" className="mt-6 text-small text-muted">
        {shown.length === 1
          ? t.resultCountSingular
          : t.resultCount.replace("{count}", String(shown.length))}
      </p>
      <div {...tabPanelProps(idBase, country)} className="mt-4 outline-none">
        <OfficeGrid offices={shown} view={view} />
      </div>
    </div>
  );
}
