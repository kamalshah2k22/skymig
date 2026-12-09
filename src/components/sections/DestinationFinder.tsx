"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Flag as FlagData } from "@/schemas/destination";
import { Flag } from "@/components/ui/Flag";
import { cn } from "@/lib/cn";

export type FinderItem = {
  href: string;
  destination: string;
  flag: FlagData;
  category: string;
  categoryName: string;
  summary: string;
};

type Labels = {
  searchLabel: string;
  searchPlaceholder: string;
  allServices: string;
  filterLabel: string;
  resultsLabel: string;
  resultLabelSingular: string;
  empty: string;
};

/**
 * Client-side finder over all offerings. Filter buttons narrow by service and
 * the search field matches destination names. The result count is announced politely.
 */
export function DestinationFinder({
  items,
  categories,
  labels,
}: {
  items: FinderItem[];
  categories: Array<{ slug: string; name: string }>;
  labels: Labels;
}) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const searchId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (category === "all" || i.category === category) &&
        (!q || i.destination.toLowerCase().includes(q)),
    );
  }, [items, category, query]);

  const filters = [{ slug: "all", name: labels.allServices }, ...categories];

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.slug}
              type="button"
              aria-pressed={category === f.slug}
              onClick={() => setCategory(f.slug)}
              className={cn(
                "min-h-10 rounded-md border px-4 text-small font-semibold transition-colors",
                category === f.slug
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink",
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
        <div className="w-full lg:max-w-sm">
          <label htmlFor={searchId} className="sr-only">
            {labels.searchLabel}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              className="min-h-12 w-full rounded-md border border-field bg-white pr-4 pl-11 text-body placeholder:text-muted/80 hover:border-ink focus:border-sky focus:outline-2 focus:outline-offset-0 focus:outline-sky"
            />
          </div>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-8 text-small text-muted">
        {results.length === 1
          ? labels.resultLabelSingular
          : labels.resultsLabel.replace("{count}", String(results.length))}
      </p>

      {results.length === 0 ? (
        <p className="mt-4 rounded-lg border border-line bg-white p-6 text-muted">{labels.empty}</p>
      ) : (
        <ul className="mt-4 border-t border-line">
          {results.map((r) => (
            <li key={r.href} className="border-b border-line">
              <Link
                href={r.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[14rem_10rem_1fr_auto]"
              >
                <span className="flex items-center gap-3 font-display text-h4 font-bold">
                  <Flag flag={r.flag} />
                  {r.destination}
                </span>
                <span className="col-start-1 row-start-2 text-small font-semibold text-muted md:col-start-2 md:row-start-1">
                  {r.categoryName}
                </span>
                <span className="hidden text-small text-muted md:block">{r.summary}</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="col-start-2 row-span-2 row-start-1 size-5 transition-transform group-hover:translate-x-1 md:col-start-4 md:row-span-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
