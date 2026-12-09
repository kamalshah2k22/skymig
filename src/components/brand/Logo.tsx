import { MARK_PATHS, MARK_VIEWBOX, WORD_PATH, WORD_VIEWBOX } from "./logo-paths";
import { cn } from "@/lib/cn";

/**
 * SKYMIG logo: the triskele mark and the wordmark, drawn as vectors in currentColor.
 * variant="horizontal" for the header, "stacked" for large placements, "mark" alone for icons.
 */
export function Logo({
  variant = "horizontal",
  className,
  title = "SKYMIG",
}: {
  variant?: "horizontal" | "stacked" | "mark";
  className?: string;
  title?: string;
}) {
  const mark = (
    <svg
      viewBox={MARK_VIEWBOX}
      aria-hidden="true"
      className={cn(variant === "stacked" ? "h-[62%]" : "h-full", "w-auto shrink-0")}
    >
      <g fill="currentColor">
        {MARK_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
  if (variant === "mark") {
    return (
      <span role="img" aria-label={title} className={cn("inline-flex", className)}>
        {mark}
      </span>
    );
  }
  const word = (
    <svg
      viewBox={WORD_VIEWBOX}
      aria-hidden="true"
      className={cn(variant === "stacked" ? "h-[17%]" : "h-[48%]", "w-auto")}
    >
      <path fill="currentColor" d={WORD_PATH} />
    </svg>
  );
  return (
    <span
      role="img"
      aria-label={title}
      className={cn(
        "inline-flex items-center",
        variant === "stacked" ? "flex-col justify-between gap-[6%]" : "gap-[0.6em]",
        className,
      )}
    >
      {mark}
      {word}
    </span>
  );
}
