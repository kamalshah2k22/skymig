import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/cn";

/**
 * Standard section opening: eyebrow, headline and optional body and link.
 * layout="split" puts the body beside the headline on large screens.
 */
export function SectionHeader({
  id,
  eyebrow,
  index,
  title,
  body,
  link,
  layout = "split",
  emphasis,
  className,
}: {
  id: string;
  eyebrow: string;
  index?: number;
  title: string;
  body?: string;
  link?: { label: string; href: string };
  layout?: "split" | "stacked";
  emphasis?: "muted" | "accent";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6",
        layout === "split" && "lg:grid-cols-12 lg:items-end lg:gap-8",
        className,
      )}
    >
      <div className={cn(layout === "split" && "lg:col-span-7")}>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <Heading level={2} id={id} text={title} emphasis={emphasis} className="mt-5" />
      </div>
      {(body || link) && (
        <div className={cn(layout === "split" ? "lg:col-span-4 lg:col-start-9" : "max-w-prose")}>
          {body && <p className="text-lead text-muted [.tone-dark_&]:text-muted-dark">{body}</p>}
          {link && (
            <ArrowLink href={link.href} className="mt-5">
              {link.label}
            </ArrowLink>
          )}
        </div>
      )}
    </div>
  );
}
