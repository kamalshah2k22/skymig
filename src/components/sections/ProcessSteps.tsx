import type { Step } from "@/schemas/common";
import { cn } from "@/lib/cn";

/**
 * Numbered process. "row" lays steps across with a connecting rule (Home, category pages);
 * "column" stacks them with a vertical rule (country pages, where steps carry more text).
 */
export function ProcessSteps({
  steps,
  layout = "row",
  className,
  headingLevel = 3,
}: {
  steps: Step[];
  layout?: "row" | "column";
  className?: string;
  headingLevel?: 3 | 4;
}) {
  const H = `h${headingLevel}` as const;
  if (layout === "column") {
    return (
      <ol className={cn("relative", className)}>
        {steps.map((s, i) => (
          <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-10 last:pb-0">
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-10 bottom-0 left-5 w-px bg-line [.tone-dark_&]:bg-line-dark"
              />
            )}
            <span className="grid size-10 place-items-center rounded-full border border-line bg-white text-small font-semibold tabular-nums [.tone-dark_&]:border-line-dark [.tone-dark_&]:bg-charcoal">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1.5">
              <H className="text-h4 font-bold">{s.title}</H>
              <p className="mt-2 max-w-prose text-muted [.tone-dark_&]:text-muted-dark">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol
      className={cn(
        "grid gap-10 sm:grid-cols-2 lg:gap-8",
        steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="relative border-t border-ink pt-6 [.tone-dark_&]:border-white"
          data-reveal
        >
          <span className="font-display text-h2 font-extrabold text-muted tabular-nums [.tone-dark_&]:text-muted-dark">
            {String(i + 1).padStart(2, "0")}
          </span>
          <H className="mt-6 text-h3">{s.title}</H>
          <p className="mt-3 text-muted [.tone-dark_&]:text-muted-dark">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
