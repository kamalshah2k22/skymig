import type { Stat } from "@/lib/stats";
import { formatNumber } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { cn } from "@/lib/cn";

/** Row of figures divided by hairlines. Values come from getStats(), never from copy. */
export function StatsBand({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 border-t border-line md:grid-cols-3 lg:grid-cols-5 [.tone-dark_&]:border-line-dark",
        className,
      )}
    >
      {stats.map((s) => (
        <div
          key={s.key}
          className="flex flex-col-reverse gap-3 border-b border-line py-8 pr-6 md:border-r md:px-6 md:first:pl-0 lg:border-b-0 lg:last:border-r-0 [.tone-dark_&]:border-line-dark"
          {...ph(s.meta)}
        >
          <dt className="text-small text-muted [.tone-dark_&]:text-muted-dark">{s.label}</dt>
          <dd className="font-display text-h1 font-extrabold tabular-nums">
            {formatNumber(s.value)}
            {s.suffix && (
              <span className="text-muted [.tone-dark_&]:text-muted-dark">{s.suffix}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
