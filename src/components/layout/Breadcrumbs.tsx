import Link from "next/link";
import { ui } from "@/content/copy/common";
import { cn } from "@/lib/cn";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo/jsonld";

export type Crumb = { label: string; href: string };

/** Breadcrumb trail with BreadcrumbList structured data. The last item is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label={ui.breadcrumb} className={cn("text-small", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted [.tone-dark_&]:text-muted-dark">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink [.tone-dark_&]:text-white">
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-ink [.tone-dark_&]:hover:text-white"
                    >
                      {c.label}
                    </Link>
                    <span aria-hidden="true" className="opacity-60">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}
