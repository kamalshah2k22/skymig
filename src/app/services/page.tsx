import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesCopy } from "@/content/copy/services";
import { categoryHref, getAllOfferings, getCategories, getFaqs } from "@/lib/data";
import { getCounts } from "@/lib/stats";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { DestinationFinder } from "@/components/sections/DestinationFinder";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

const c = servicesCopy.index;

export const metadata = pageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: "/services",
});

export default async function ServicesPage() {
  const [categories, offerings, faqs] = await Promise.all([
    getCategories(),
    getAllOfferings(),
    getFaqs("services"),
  ]);
  const counts = getCounts();
  const nameOf = (slug: string) => categories.find((x) => x.slug === slug)?.name ?? slug;

  return (
    <>
      <PageHero
        crumbs={[{ label: c.meta.title, href: "/services" }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        body={fill(c.hero.body, { categories: counts.categories, offerings: counts.offerings })}
        image="services-hero"
      />

      <Section labelledBy="categories-title">
        <Container>
          <h2 id="categories-title" className="sr-only">
            {c.categoriesTitle}
          </h2>
          <div className="space-y-24 lg:space-y-32">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                variant="split"
                index={i + 1}
                reverse={i % 2 === 1}
                ctaLabel={fill(c.categoryCta, { name: cat.name })}
                chips={offerings
                  .filter((o) => o.category === cat.slug)
                  .map((o) => ({
                    label: o.destinationEntity.name,
                    href: o.href,
                    flag: o.destinationEntity.flag,
                  }))}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="paper" labelledBy="finder-title" id="finder">
        <Container>
          <SectionHeader
            id="finder-title"
            eyebrow={c.finder.eyebrow}
            title={c.finder.title}
            body={c.finder.body}
          />
          <div className="mt-12">
            <DestinationFinder
              categories={categories.map((x) => ({ slug: x.slug, name: x.name }))}
              labels={c.finder}
              items={offerings.map((o) => ({
                href: o.href,
                destination: o.destinationEntity.name,
                flag: o.destinationEntity.flag,
                category: o.category,
                categoryName: o.categoryEntity.name,
                summary: o.summary,
              }))}
            />
          </div>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="connections-title">
        <Container>
          <SectionHeader
            id="connections-title"
            eyebrow={c.connections.eyebrow}
            title={c.connections.title}
            body={c.connections.body}
          />
          <ul
            className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line-dark bg-line-dark md:grid-cols-2"
            {...ph(c.placeholderMeta)}
          >
            {categories.flatMap((cat) =>
              cat.connectsTo.map((link) => (
                <li key={`${cat.slug}-${link.category}`} className="bg-ink p-6 md:p-8">
                  <p className="flex flex-wrap items-center gap-3 font-display text-h4 font-bold">
                    <Link href={categoryHref(cat.slug)} className="hover:text-sky-light">
                      {cat.name}
                    </Link>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4 text-muted-dark"
                    />
                    <span className="sr-only">leads to</span>
                    <Link href={categoryHref(link.category)} className="hover:text-sky-light">
                      {nameOf(link.category)}
                    </Link>
                  </p>
                  <p className="mt-3 text-muted-dark">{link.reason}</p>
                </li>
              )),
            )}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="services-faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>{c.faq.eyebrow}</Eyebrow>
              <Heading level={2} id="services-faq-title" text={c.faq.title} className="mt-5" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FAQ faqs={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      <CTABand eyebrow={c.cta.eyebrow} title={c.cta.title} body={c.cta.body} layout="stacked" />
    </>
  );
}
