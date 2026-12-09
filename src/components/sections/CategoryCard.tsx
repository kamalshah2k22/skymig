import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/schemas/service";
import { categoryHref } from "@/lib/data";
import { cn } from "@/lib/cn";
import { ph } from "@/lib/placeholder";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Photo } from "@/components/ui/Photo";
import { CountryChips, type Chip } from "./CountryChips";

/**
 * A service category, in three compositions:
 * - "editorial": large image card for the Home services band.
 * - "split": alternating image and text block for the Services index.
 * - "compact": small linked card for "other services" strips on detail pages.
 */
export function CategoryCard({
  category,
  chips,
  variant,
  index,
  reverse,
  ctaLabel,
  className,
}: {
  category: Category;
  chips: Chip[];
  variant: "editorial" | "split" | "compact";
  index: number;
  reverse?: boolean;
  ctaLabel?: string;
  className?: string;
}) {
  const href = categoryHref(category.slug);
  const number = String(index).padStart(2, "0");

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex h-full flex-col justify-between gap-8 rounded-lg border border-line bg-white p-6 transition-colors hover:border-ink [.tone-dark_&]:border-line-dark [.tone-dark_&]:bg-transparent [.tone-dark_&]:hover:border-white",
          className,
        )}
      >
        <div>
          <p className="text-eyebrow font-semibold text-muted tabular-nums [.tone-dark_&]:text-muted-dark">
            {number}
          </p>
          <p className="mt-3 font-display text-h3 font-bold">{category.name}</p>
          <p className="mt-2 text-small text-muted [.tone-dark_&]:text-muted-dark">
            {category.descriptor}
          </p>
        </div>
        <p className="flex items-center justify-between text-small font-semibold">
          {chips.length} {chips.length === 1 ? "destination" : "destinations"}
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </p>
      </Link>
    );
  }

  if (variant === "split") {
    return (
      <article
        aria-labelledby={`cat-${category.slug}`}
        className={cn("grid items-center gap-8 lg:grid-cols-12 lg:gap-12", className)}
      >
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className={cn(
            "group relative block aspect-[4/3] overflow-hidden rounded-lg lg:col-span-7",
            reverse && "lg:order-2 lg:col-start-6",
          )}
        >
          <Photo id={category.image} hoverZoom sizes="(min-width: 1024px) 55vw, 100vw" />
        </Link>
        <div
          className={cn(
            "lg:col-span-5",
            reverse ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-8",
          )}
          {...ph(category.meta)}
        >
          <p className="text-eyebrow font-semibold text-muted tabular-nums [.tone-dark_&]:text-muted-dark">
            {number}
          </p>
          <h3 id={`cat-${category.slug}`} className="mt-4 text-h2">
            <Link href={href} className="hover:text-sky">
              {category.fullName}
            </Link>
          </h3>
          <p className="mt-5 text-lead text-muted">{category.promise}</p>
          <p className="mt-4 text-muted">{category.overview[0]}</p>
          <CountryChips items={chips} label={`${category.name} destinations`} className="mt-8" />
          {ctaLabel && (
            <ArrowLink href={href} className="mt-8">
              {ctaLabel}
            </ArrowLink>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      aria-labelledby={`cat-${category.slug}`}
      className={cn("group flex flex-col", className)}
      data-reveal
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[3/2] overflow-hidden rounded-lg"
      >
        <Photo id={category.image} hoverZoom sizes="(min-width: 1024px) 50vw, 100vw" />
      </Link>
      <div className="mt-6 flex items-baseline gap-4" {...ph(category.meta)}>
        <span className="text-eyebrow font-semibold text-muted-dark tabular-nums">{number}</span>
        <div>
          <h3 id={`cat-${category.slug}`} className="text-h3">
            <Link href={href} className="hover:text-sky-light">
              {category.name}
            </Link>
          </h3>
          <p className="mt-2 max-w-md text-muted-dark">{category.promise}</p>
        </div>
      </div>
      <CountryChips items={chips} label={`${category.name} destinations`} className="mt-6 pl-9" />
    </article>
  );
}
