import { homeCopy } from "@/content/copy/home";
import { getCounts } from "@/lib/stats";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { OfficePicker } from "./OfficePicker";

/** Home hero: display headline, two CTAs, a wide image and the office quick-picker. */
export function HomeHero() {
  const c = homeCopy.hero;
  const counts = getCounts();
  return (
    <section aria-labelledby="hero-title" className="pt-12 md:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end" {...ph(c.meta)}>
          <div className="lg:col-span-8">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Heading level={1} size="display" id="hero-title" text={c.title} className="mt-6" />
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <p className="text-lead text-muted">
              {fill(c.body, { offices: counts.offices, countries: counts.officeCountries })}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={c.primary.href} variant="accent">
                {c.primary.label}
              </ButtonLink>
              <ButtonLink href={c.secondary.href} variant="secondary">
                {c.secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>

      <div className="mx-auto mt-12 max-w-[120rem] md:mt-16 md:px-gutter">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] md:rounded-lg lg:aspect-[21/9]">
          <Photo id="home-hero" priority sizes="(min-width: 1920px) 1920px, 100vw" />
        </div>
      </div>

      <Container className="border-b border-line py-6 md:py-8">
        <OfficePicker label={c.pickerLabel} />
      </Container>
    </section>
  );
}
