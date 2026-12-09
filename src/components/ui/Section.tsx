import { cn } from "@/lib/cn";

export type Tone = "white" | "paper" | "ink" | "charcoal";

const toneClass: Record<Tone, string> = {
  white: "bg-white text-ink",
  paper: "bg-paper text-ink",
  ink: "tone-dark bg-ink text-white",
  charcoal: "tone-dark bg-charcoal text-white",
};

/**
 * A page band. Alternate tones for rhythm; never more than two dark bands in a row.
 * Usage: <Section tone="paper" id="process" labelledBy="process-title">...</Section>
 */
export function Section({
  children,
  tone = "white",
  spacing = "default",
  id,
  labelledBy,
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  spacing?: "default" | "small" | "none";
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        toneClass[tone],
        spacing === "default" && "py-section",
        spacing === "small" && "py-section-sm",
        className,
      )}
    >
      {children}
    </section>
  );
}

export const isDark = (tone: Tone) => tone === "ink" || tone === "charcoal";
