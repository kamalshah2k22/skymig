import { cn } from "@/lib/cn";

/** Numbered list of capabilities with hairline dividers. Suits short title-and-sentence items. */
export function FeatureList({
  items,
  className,
}: {
  items: Array<{ title: string; body: string }>;
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "divide-y divide-line border-y border-line [.tone-dark_&]:divide-line-dark [.tone-dark_&]:border-line-dark",
        className,
      )}
    >
      {items.map((item, i) => (
        <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6">
          <span className="text-small font-semibold text-muted tabular-nums [.tone-dark_&]:text-muted-dark">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-h4 font-bold">{item.title}</h3>
          <p className="text-muted [.tone-dark_&]:text-muted-dark">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
