import Link from "next/link";
import type { OfferingView } from "@/lib/data";
import { ph } from "@/lib/placeholder";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Flag } from "@/components/ui/Flag";
import { Photo } from "@/components/ui/Photo";

/**
 * Full-height destination panel for categories with only two destinations,
 * so a pair reads as a deliberate feature rather than a half-empty grid.
 */
export function DestinationPanel({
  offering,
  linkLabel,
}: {
  offering: OfferingView;
  linkLabel: string;
}) {
  const d = offering.destinationEntity;
  return (
    <article
      aria-labelledby={`panel-${offering.destination}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white"
    >
      <Link
        href={offering.href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Photo id={d.image.card} hoverZoom sizes="(min-width: 1024px) 50vw, 100vw" />
      </Link>
      <div className="flex flex-1 flex-col p-6 md:p-10" {...ph(offering.meta)}>
        <h3 id={`panel-${offering.destination}`} className="flex items-center gap-3 text-h2">
          <Flag flag={d.flag} className="w-7" />
          <Link href={offering.href} className="hover:text-sky">
            {d.name}
          </Link>
        </h3>
        <p className="mt-4 text-lead text-muted">{offering.summary}</p>
        <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
          {offering.highlights.map((h) => (
            <div key={h.label} className="bg-white p-4">
              <dt className="text-small text-muted">{h.label}</dt>
              <dd className="mt-1 font-semibold">{h.value}</dd>
            </div>
          ))}
        </dl>
        <ArrowLink href={offering.href} className="mt-auto pt-8">
          {linkLabel}
        </ArrowLink>
      </div>
    </article>
  );
}
