import type { Milestone } from "@/schemas/company";
import { ph } from "@/lib/placeholder";
import { cn } from "@/lib/cn";

/** Vertical milestone list: year on the left, a hairline rail with dots, text on the right. */
export function Timeline({ items, className }: { items: Milestone[]; className?: string }) {
  return (
    <ol className={cn("relative", className)}>
      {items.map((m, i) => (
        <li
          key={`${m.year}-${m.title}`}
          className="relative grid grid-cols-[4.5rem_1fr] gap-6 md:grid-cols-[8rem_1fr] md:gap-10"
          {...ph(m.meta)}
        >
          <p className="font-display text-h3 font-extrabold tabular-nums">{m.year}</p>
          <div className="relative border-l border-line pb-10 pl-6 md:pl-10 [.tone-dark_&]:border-line-dark">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-2.5 -left-[5px] size-[9px] rounded-full border-2",
                i === items.length - 1
                  ? "border-sky bg-sky [.tone-dark_&]:border-sky-light [.tone-dark_&]:bg-sky-light"
                  : "border-ink bg-white [.tone-dark_&]:border-white [.tone-dark_&]:bg-ink",
              )}
            />
            <h3 className="text-h4 font-bold">{m.title}</h3>
            <p className="mt-2 max-w-prose text-muted [.tone-dark_&]:text-muted-dark">{m.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
