import type { Flag as FlagData } from "@/schemas/destination";
import { cn } from "@/lib/cn";
import { FLAG_SVGS } from "./flag-svgs";

/**
 * Small flag. Decorative by default (the country name is always shown next to it).
 * Multi-country areas such as Schengen render a neutral lettered mark, not any official symbol.
 */
export function Flag({ flag, className }: { flag: FlagData | string; className?: string }) {
  const data: FlagData = typeof flag === "string" ? { type: "country", iso2: flag } : flag;
  const box = cn(
    "inline-block aspect-[3/2] w-5 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 [&>svg]:block [&>svg]:h-full [&>svg]:w-full",
    className,
  );
  if (data.type === "area") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          box,
          "grid place-items-center bg-white text-[0.5625rem] leading-none font-bold text-ink ring-ink/40",
        )}
      >
        {data.label}
      </span>
    );
  }
  const svg = FLAG_SVGS[data.iso2];
  if (!svg) return <span aria-hidden="true" className={cn(box, "bg-line")} />;
  // Static, build-time generated SVG markup from a trusted package.
  return <span aria-hidden="true" className={box} dangerouslySetInnerHTML={{ __html: svg }} />;
}
