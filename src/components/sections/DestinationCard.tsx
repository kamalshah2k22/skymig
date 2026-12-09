import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/schemas/destination";
import { cn } from "@/lib/cn";
import { ph } from "@/lib/placeholder";
import { Flag } from "@/components/ui/Flag";
import { Photo } from "@/components/ui/Photo";

/**
 * Destination image card. "portrait" for the Home destination strip,
 * "landscape" for category grids, "feature" for the large lead card.
 */
export function DestinationCard({
  destination,
  href,
  meta,
  services,
  variant = "landscape",
  sizes,
  headingLevel = 3,
  className,
}: {
  destination: Destination;
  href: string;
  /** Short line under the name, e.g. the offering summary. */
  meta?: string;
  /** Service names to list, e.g. ["Visit Visa", "Study Visa"]. */
  services?: string[];
  variant?: "portrait" | "landscape" | "feature";
  sizes: string;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const H = `h${headingLevel}` as const;
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-paper",
          variant === "portrait" && "aspect-[3/4]",
          variant === "landscape" && "aspect-[4/3]",
          variant === "feature" && "aspect-[4/3] lg:aspect-auto lg:min-h-[28rem] lg:flex-1",
        )}
      >
        <Photo id={destination.image.card} hoverZoom sizes={sizes} />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div {...ph(destination.meta)}>
          <H className="flex items-center gap-2.5 text-h4 font-bold">
            <Flag flag={destination.flag} />
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {destination.name}
            </Link>
          </H>
          {meta && (
            <p className="mt-2 text-small text-muted [.tone-dark_&]:text-muted-dark">{meta}</p>
          )}
          {services && services.length > 0 && (
            <p className="mt-2 text-small text-muted [.tone-dark_&]:text-muted-dark">
              {services.join(", ")}
            </p>
          )}
        </div>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </article>
  );
}
