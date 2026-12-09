import Image from "next/image";
import { images } from "@/content/images";
import { imageMeta } from "@/content/generated/image-meta";
import { cn } from "@/lib/cn";

/**
 * Renders a registered image by key, filling its positioned parent.
 * The parent sets the aspect ratio. Pending slots (no file yet) render a
 * neutral frame so layouts can be reviewed before imagery is final.
 *
 * Usage: <div className="relative aspect-[4/3]"><Photo id="dest-uk" sizes="(min-width: 1024px) 33vw, 100vw" /></div>
 */
export function Photo({
  id,
  sizes,
  priority = false,
  className,
  hoverZoom = false,
}: {
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  hoverZoom?: boolean;
}) {
  const entry = images[id];
  const meta = imageMeta[id];
  if (!entry) throw new Error(`Unknown image key: ${id}`);

  if (!meta) {
    return (
      <div
        role="img"
        aria-label={entry.alt}
        data-placeholder={`Image pending: ${entry.file}`}
        className={cn(
          "absolute inset-0 overflow-hidden bg-paper [.tone-dark_&]:bg-line-dark",
          className,
        )}
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full text-line [.tone-dark_&]:text-charcoal"
        >
          <defs>
            <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={`/images/${entry.file}`}
      alt={entry.alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      quality={priority ? 80 : 70}
      placeholder="blur"
      blurDataURL={meta.blurDataURL}
      style={{ objectPosition: entry.focus ?? "50% 50%" }}
      className={cn(
        "photo object-cover",
        hoverZoom &&
          "transition-transform duration-700 ease-(--ease-out-soft) motion-safe:group-hover:scale-[1.03]",
        className,
      )}
    />
  );
}
