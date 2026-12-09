import Link from "next/link";
import { roleLabel } from "@/content/copy/common";
import { getOffices, officeHref } from "@/lib/data";
import { Flag } from "@/components/ui/Flag";

/** Compact office quick-picker: flag, city and role, each linking to the office page. */
export async function OfficePicker({ label }: { label: string }) {
  const offices = await getOffices();
  return (
    <nav aria-label={label} className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
      <p className="shrink-0 text-eyebrow font-semibold text-muted uppercase">{label}</p>
      <ul className="-mx-gutter flex snap-x [scrollbar-width:none] gap-2 overflow-x-auto px-gutter md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {offices.map((o) => (
          <li key={o.slug} className="shrink-0 snap-start">
            <Link
              href={officeHref(o.slug)}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-md border border-line bg-white px-3.5 text-small transition-colors hover:border-ink"
            >
              <Flag flag={o.country.iso2} />
              <span className="font-semibold">{o.city}</span>
              {o.role === "head" && <span className="text-sky">{roleLabel.head}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
