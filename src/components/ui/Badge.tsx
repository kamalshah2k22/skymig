import { cn } from "@/lib/cn";

/** Small label, e.g. an office role. tone="accent" for the one key label (head office). */
export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2 py-1 text-[0.6875rem] leading-none font-semibold tracking-[0.08em] uppercase",
        tone === "neutral" &&
          "border border-line text-muted [.tone-dark_&]:border-line-dark [.tone-dark_&]:text-muted-dark",
        tone === "accent" &&
          "bg-sky-tint text-sky [.tone-dark_&]:bg-sky-light/15 [.tone-dark_&]:text-sky-light",
        tone === "dark" && "bg-ink text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}
