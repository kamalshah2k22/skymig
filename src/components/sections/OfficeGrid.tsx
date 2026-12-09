import Link from "next/link";
import type { Office } from "@/schemas/office";
import { officesCopy } from "@/content/copy/offices";
import { roleLabel } from "@/content/copy/common";
import { officeHref } from "@/lib/data";
import { Flag } from "@/components/ui/Flag";
import { OfficeCard } from "./OfficeCard";

const t = officesCopy.index.table;

/** Offices as cards or as a compact table. Shared by the server fallback and the client explorer. */
export function OfficeGrid({
  offices,
  view = "cards",
}: {
  offices: Office[];
  view?: "cards" | "list";
}) {
  if (view === "list") {
    return (
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[44rem] text-left text-small">
          <thead className="bg-paper text-muted">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.city}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.country}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.role}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.phone}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.email}
              </th>
            </tr>
          </thead>
          <tbody>
            {offices.map((o) => (
              <tr key={o.slug} className="border-t border-line">
                <th scope="row" className="px-5 py-4 font-semibold">
                  <Link href={officeHref(o.slug)} className="hover:text-sky">
                    {o.city}
                  </Link>
                </th>
                <td className="px-5 py-4">
                  <span className="flex items-center gap-2">
                    <Flag flag={o.country.iso2} />
                    {o.country.name}
                  </span>
                </td>
                <td
                  className={
                    o.role === "head" ? "px-5 py-4 font-semibold text-sky" : "px-5 py-4 text-muted"
                  }
                >
                  {roleLabel[o.role]}
                </td>
                <td className="px-5 py-4">
                  <a href={`tel:${o.phones[0]?.e164}`} className="hover:text-sky">
                    {o.phones[0]?.display}
                  </a>
                </td>
                <td className="px-5 py-4">
                  <a href={`mailto:${o.email}`} className="hover:text-sky">
                    {o.email}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {offices.map((o) => (
        <li key={o.slug}>
          <OfficeCard office={o} variant="full" />
        </li>
      ))}
    </ul>
  );
}
