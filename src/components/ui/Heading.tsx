import { Fragment } from "react";
import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3 | 4;
type Size = "display" | "h1" | "h2" | "h3" | "h4";

const sizeClass: Record<Size, string> = {
  display: "text-display font-extrabold",
  h1: "text-h1 font-extrabold",
  h2: "text-h2 font-bold",
  h3: "text-h3 font-bold",
  h4: "text-h4 font-semibold",
};

/**
 * Renders a headline from content. Wrap one word in *asterisks* to emphasise it,
 * and use "\n" for a deliberate line break (desktop only).
 * emphasis="muted" (default) sets the word in grey; "accent" uses the brand blue,
 * which counts as the section's one accent moment.
 */
export function Heading({
  level,
  size,
  text,
  emphasis = "muted",
  id,
  className,
}: {
  level: Level;
  size?: Size;
  text: string;
  emphasis?: "muted" | "accent";
  id?: string;
  className?: string;
}) {
  const Tag = `h${level}` as const;
  const lines = text.split("\n");
  return (
    <Tag id={id} className={cn(sizeClass[size ?? (`h${level}` as Size)], className)}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br className="hidden md:block" />}
          {i > 0 && <span className="md:hidden"> </span>}
          {renderEmphasis(line, emphasis)}
        </Fragment>
      ))}
    </Tag>
  );
}

function renderEmphasis(line: string, emphasis: "muted" | "accent") {
  const parts = line.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <span
        key={i}
        className={
          emphasis === "accent"
            ? "text-sky [.tone-dark_&]:text-sky-light"
            : "text-muted [.tone-dark_&]:text-muted-dark"
        }
      >
        {part.slice(1, -1)}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Strips emphasis markers for plain-text uses such as metadata. */
export const plainHeading = (text: string) => text.replace(/\*/g, "").replace(/\n/g, " ");
