import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { primaryCta } from "@/config/navigation";
import { servicesCopy } from "@/content/copy/services";
import {
  getCategories,
  getCategoryBySlug,
  getFaqs,
  getOfferingsByCategory,
  getOfficesForCategory,
} from "@/lib/data";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { categoryServiceLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { DestinationPanel } from "@/components/sections/DestinationPanel";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { OfficeCard } from "@/components/sections/OfficeCard";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { Disclaimer } from "@/components/sections/Disclaimer";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

const c = servicesCopy.category;

export async function generateStaticParams() {
  return (await getCategories()).map((x) => ({ category: x.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.fullName,
    description: `${category.promise} ${category.descriptor}.`,
    path: `/services/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps<"/services/[category]">) {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [offerings, offices, faqs, categories] = await Promise.all([
    getOfferingsByCategory(category.slug),
    getOfficesForCategory(category.slug),
    getFaqs(`category:${category.slug}`),
    getCategories(),
  ]);
  const others = categories.filter((x) => x.slug !== category.slug);
  const allOfferings = await Promise.all(others.map((x) => getOfferingsByCategory(x.slug)));
  const n = offerings.length;
  const contactHref = `/contact?category=${category.slug}`;

  return (
    <>
      <PageHero
        crumbs={[
          { label: c.breadcrumb, href: "/services" },
          { label: category.name, href: `/services/${category.slug}` },
        ]}
        eyebrow={category.fullName}
        title={category.promise}
        body={category.overview[0]}
        image={category.image}
        imageLayout="side"
        actions={
          <>
            <ButtonLink href={contactHref}>{primaryCta.label}</ButtonLink>
            <ButtonLink href="#destinations" variant="secondary">
              {c.destinationsEyebrow}
            </ButtonLink>
          </>
        }
      />

      {/* Overview */}
      {category.overview.length > 1 && (
        <Section spacing="small" labelledBy="overview-title">
          <Container>
            <div
              className="grid gap-8 border-t border-line pt-12 lg:grid-cols-12"
              {...ph(category.meta)}
            >
              <div className="lg:col-span-4">
                <Eyebrow>{c.overviewEyebrow}</Eyebrow>
                <h2 id="overview-title" className="sr-only">
                  {c.overviewEyebrow}
                </h2>
              </div>
              <div className="space-y-5 text-lead text-muted lg:col-span-7 lg:col-start-6">
                {category.overview.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Destinations: layout adapts to the number of items */}
      <Section tone="paper" labelledBy="destinations-title" id="destinations">
        <Container>
          <SectionHeader
            id="destinations-title"
            eyebrow={c.destinationsEyebrow}
            title={c.destinationsTitle}
          />
          {n <= 2 ? (
            <div className={cn("mt-14 grid gap-6", n === 2 && "lg:grid-cols-2")}>
              {offerings.map((o) => (
                <DestinationPanel key={o.href} offering={o} linkLabel={`${o.title}`} />
              ))}
            </div>
          ) : (
            <ul
              className={cn(
                "mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2",
                n === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3",
              )}
            >
              {offerings.map((o) => (
                <li key={o.href}>
                  <DestinationCard
                    destination={o.destinationEntity}
                    href={o.href}
                    meta={o.summary}
                    variant="landscape"
                    sizes={
                      n === 4
                        ? "(min-width: 640px) 50vw, 100vw"
                        : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      {/* Process */}
      <Section labelledBy="process-title">
        <Container>
          <SectionHeader
            id="process-title"
            eyebrow={c.processEyebrow}
            title={fill(c.processTitle, { name: category.name })}
            layout="stacked"
          />
          <div {...ph(category.meta)}>
            <ProcessSteps steps={category.process} className="mt-14" />
          </div>
        </Container>
      </Section>

      {/* Audience and expectations */}
      <Section tone="ink" labelledBy="audience-title">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-8" {...ph(category.meta)}>
            <div className="lg:col-span-6">
              <Eyebrow>{c.audienceEyebrow}</Eyebrow>
              <Heading level={2} id="audience-title" text={c.audienceTitle} className="mt-5" />
              <ul className="mt-10 divide-y divide-line-dark border-y border-line-dark">
                {category.audience.map((a) => (
                  <li key={a.title} className="py-6">
                    <h3 className="text-h4 font-bold">{a.title}</h3>
                    <p className="mt-2 text-muted-dark">{a.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Eyebrow>{c.expectEyebrow}</Eyebrow>
              <Heading level={2} size="h3" text={c.expectTitle} className="mt-5" />
              <ul className="mt-10 space-y-5">
                {category.expectations.map((e) => (
                  <li key={e} className="flex gap-4">
                    <Check
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-1 size-5 shrink-0 text-sky-light"
                    />
                    <span className="text-white/90">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Regulatory note and offices */}
      <Section labelledBy="offices-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Eyebrow>{c.regulatoryEyebrow}</Eyebrow>
              <Disclaimer className="mt-6" />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Eyebrow>{c.officesEyebrow}</Eyebrow>
              <Heading
                level={2}
                size="h3"
                id="offices-title"
                text={fill(c.officesTitle, { name: category.name })}
                className="mt-5"
              />
              <div className="mt-6 border-t border-line">
                {offices.map((o) => (
                  <OfficeCard key={o.slug} office={o} variant="related" />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <Section tone="paper" labelledBy="category-faq-title">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <Eyebrow>{c.faqEyebrow}</Eyebrow>
                <Heading
                  level={2}
                  id="category-faq-title"
                  text={fill(c.faqTitle, { name: category.name })}
                  className="mt-5"
                />
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <FAQ faqs={faqs} />
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Other categories */}
      <Section labelledBy="other-title" spacing="small">
        <Container>
          <SectionHeader
            id="other-title"
            eyebrow={c.otherEyebrow}
            title={c.otherTitle}
            layout="stacked"
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o, i) => (
              <li key={o.slug}>
                <CategoryCard
                  category={o}
                  variant="compact"
                  index={categories.indexOf(o) + 1}
                  chips={(allOfferings[i] ?? []).map((x) => ({
                    label: x.destinationEntity.name,
                    href: x.href,
                    flag: x.destinationEntity.flag,
                  }))}
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABand
        eyebrow={category.fullName}
        title={fill(c.ctaTitle, { name: category.name })}
        body={c.ctaBody}
        primary={{ label: primaryCta.label, href: contactHref }}
        whatsappMessage={fill(c.whatsappMessage, { name: category.fullName })}
      />
      <JsonLd data={categoryServiceLd(category)} />
    </>
  );
}
