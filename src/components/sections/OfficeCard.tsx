import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Office } from "@/schemas/office";
import { roleLabel, ui } from "@/content/copy/common";
import { officeHref } from "@/lib/data";
import { cn } from "@/lib/cn";
import { ph } from "@/lib/placeholder";
import { Badge } from "@/components/ui/Badge";
import { Flag } from "@/components/ui/Flag";

/**
 * Office card in three compositions:
 * - "full": address, phones, email, hours and links (Offices index).
 * - "presence": city, role and main phone, for the Home presence section on dark.
 * - "related": a slim linked row for related-offices strips.
 */
export function OfficeCard({
  office,
  variant = "full",
  className,
}: {
  office: Office;
  variant?: "full" | "presence" | "related";
  className?: string;
}) {
  const href = officeHref(office.slug);
  const isHead = office.role === "head";
  const mapLink = !office.meta.placeholder && office.mapUrl ? office.mapUrl : undefined;

  if (variant === "related") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex items-center justify-between gap-4 border-b border-line py-5",
          className,
        )}
      >
        <span className="flex items-center gap-3">
          <Flag flag={office.country.iso2} />
          <span className="font-display text-h4 font-bold">{office.city}</span>
          <span className="hidden text-small text-muted sm:inline">{office.country.name}</span>
        </span>
        <span className="flex items-center gap-4 text-small text-muted">
          {roleLabel[office.role]}
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 text-ink transition-transform group-hover:translate-x-1"
          />
        </span>
      </Link>
    );
  }

  if (variant === "presence") {
    return (
      <article
        className={cn(
          "group relative flex h-full flex-col justify-between gap-6 rounded-lg border border-line-dark p-6 transition-colors hover:border-white/50",
          className,
        )}
        {...ph(office.meta)}
      >
        <div>
          <p className="flex items-center gap-2.5 text-small text-muted-dark">
            <Flag flag={office.country.iso2} />
            {office.country.name}
          </p>
          <h3 className="mt-4 text-h3">
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {office.city}
            </Link>
          </h3>
          <p
            className={cn(
              "mt-1 text-small",
              isHead ? "font-semibold text-sky-light" : "text-muted-dark",
            )}
          >
            {roleLabel[office.role]}
          </p>
        </div>
        <p className="flex items-center justify-between text-small text-muted-dark">
          <span>{office.phones[0]?.display}</span>
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 text-white transition-transform group-hover:translate-x-1"
          />
        </p>
      </article>
    );
  }

  return (
    <article
      aria-labelledby={`office-${office.slug}`}
      className={cn(
        "flex h-full flex-col rounded-lg border bg-white p-6 md:p-8",
        isHead ? "border-ink" : "border-line",
        className,
      )}
      {...ph(office.meta)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2.5 text-small text-muted">
            <Flag flag={office.country.iso2} />
            {office.country.name}
          </p>
          <h3 id={`office-${office.slug}`} className="mt-3 text-h3">
            {office.city}
          </h3>
        </div>
        <Badge tone={isHead ? "accent" : "neutral"}>{roleLabel[office.role]}</Badge>
      </div>

      <dl className="mt-8 space-y-4 text-small">
        <div className="flex gap-3">
          <dt>
            <span className="sr-only">Address</span>
            <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
          </dt>
          <dd>
            <address className="not-italic">
              {office.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt>
            <span className="sr-only">Phone</span>
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
          </dt>
          <dd className="space-y-1">
            {office.phones.map((p) => (
              <a key={p.e164} href={`tel:${p.e164}`} className="block hover:text-sky">
                {p.display} <span className="text-muted">{p.label}</span>
              </a>
            ))}
          </dd>
        </div>
        <div className="flex gap-3">
          <dt>
            <span className="sr-only">Email</span>
            <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
          </dt>
          <dd>
            <a href={`mailto:${office.email}`} className="hover:text-sky">
              {office.email}
            </a>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt>
            <span className="sr-only">Hours</span>
            <Clock aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
          </dt>
          <dd>
            {office.hours.map((h) => (
              <span key={h.days} className="block">
                {h.days}, {h.time}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-small font-semibold underline-offset-4 hover:underline"
        >
          {ui.viewOffice}
          <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </Link>
        {mapLink && (
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-small text-muted hover:text-ink"
          >
            {ui.openMap}
          </a>
        )}
      </div>
    </article>
  );
}
