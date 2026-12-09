import Link from "next/link";
import type { Flag as FlagData } from "@/schemas/destination";
import { Flag } from "@/components/ui/Flag";
import { cn } from "@/lib/cn";

export type Chip = { label: string; href: string; flag: FlagData };

/** Country links as small flagged chips. Adapts to light and dark bands. */
export function CountryChips({
  items,
  label,
  className,
}: {
  items: Chip[];
  label?: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className={cn(
              "inline-flex min-h-9 items-center gap-2 rounded-sm border px-3 text-small font-medium transition-colors",
              "border-line bg-white text-ink hover:border-ink",
              "[.tone-dark_&]:border-line-dark [.tone-dark_&]:bg-transparent [.tone-dark_&]:text-white [.tone-dark_&]:hover:border-white",
            )}
          >
            <Flag flag={c.flag} className="w-4" />
            {c.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
