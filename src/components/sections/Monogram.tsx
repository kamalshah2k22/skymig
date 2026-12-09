import { initials } from "@/lib/format";
import { cn } from "@/lib/cn";

/** Initials avatar used for all people. No stock faces are ever used for staff. */
export function Monogram({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-line bg-paper font-display font-bold tracking-tight text-ink",
        size === "md" ? "size-14 text-h4" : "size-20 text-h3",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
