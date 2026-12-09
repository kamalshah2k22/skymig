import type { Person } from "@/schemas/company";
import { ph } from "@/lib/placeholder";
import { cn } from "@/lib/cn";
import { Monogram } from "./Monogram";

/**
 * Leadership profiles with monogram avatars.
 * "teaser": name and role only (Home). "full": with biography (About).
 */
export function LeadershipGrid({
  people,
  variant,
  className,
}: {
  people: Person[];
  variant: "teaser" | "full";
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2",
        variant === "teaser" ? "lg:grid-cols-3" : "lg:grid-cols-3",
        className,
      )}
    >
      {people.map((p) => (
        <li key={p.slug} className="flex flex-col gap-8 bg-white p-6 md:p-8" {...ph(p.meta)}>
          <Monogram name={p.name} size={variant === "full" ? "lg" : "md"} />
          <div>
            <h3 className="text-h4 font-bold">{p.name}</h3>
            <p className="mt-1 text-small text-muted">{p.role}</p>
            {variant === "full" && <p className="mt-4 text-small text-muted">{p.bio}</p>}
          </div>
        </li>
      ))}
      {/* Fill the last row so the hairline grid never shows a grey gap. */}
      {Array.from({ length: (2 - (people.length % 2)) % 2 }, (_, i) => (
        <li key={`sm-${i}`} aria-hidden="true" className="hidden bg-white sm:block lg:hidden" />
      ))}
      {Array.from({ length: (3 - (people.length % 3)) % 3 }, (_, i) => (
        <li key={`lg-${i}`} aria-hidden="true" className="hidden bg-white lg:block" />
      ))}
    </ul>
  );
}
