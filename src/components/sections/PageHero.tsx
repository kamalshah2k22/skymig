import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

/**
 * Inner-page hero. Breadcrumb, eyebrow, H1 and lead, with an optional image:
 * "wide" sets the image full width beneath the text, "side" beside it.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  body,
  image,
  imageLayout = "wide",
  actions,
  aside,
  className,
}: {
  crumbs?: Crumb[];
  eyebrow: React.ReactNode;
  title: string;
  body?: string;
  image?: string;
  imageLayout?: "wide" | "side";
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  const side = image && imageLayout === "side";
  return (
    <section
      aria-labelledby="page-title"
      className={cn("pt-8 md:pt-12", !image && "pb-section-sm", className)}
    >
      <Container>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div
          className={cn(
            "grid gap-10 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-8",
            side ? "lg:items-center" : "lg:items-end",
          )}
        >
          <div className={cn(side ? "lg:col-span-6" : "lg:col-span-8")}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Heading level={1} id="page-title" text={title} className="mt-6" />
            {side && body && <p className="mt-6 max-w-prose text-lead text-muted">{body}</p>}
            {side && actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {side ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:col-span-6">
              <Photo id={image} priority sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          ) : (
            <div className="lg:col-span-4 lg:pb-2">
              {body && <p className="text-lead text-muted">{body}</p>}
              {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
              {aside}
            </div>
          )}
        </div>
      </Container>
      {image && !side && (
        <div className="mx-auto mt-12 max-w-[120rem] md:mt-16 md:px-gutter">
          <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[2/1] md:rounded-lg lg:aspect-[5/2]">
            <Photo id={image} priority sizes="(min-width: 1920px) 1920px, 100vw" />
          </div>
        </div>
      )}
    </section>
  );
}
