import { Suspense } from "react";
import { officesCopy } from "@/content/copy/offices";
import { primaryCta } from "@/config/navigation";
import { getFaqs, getOffices, getOfficesByCountry } from "@/lib/data";
import { getCounts } from "@/lib/stats";
import { fill } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { OfficesExplorer } from "@/components/sections/OfficesExplorer";
import { OfficeGrid } from "@/components/sections/OfficeGrid";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

const t = officesCopy.index;

export const metadata = pageMetadata({
  title: t.meta.title,
  description: t.meta.description,
  path: "/offices",
});

export default async function OfficesPage() {
  const [offices, byCountry, faqs, counts] = await Promise.all([
    getOffices(),
    getOfficesByCountry(),
    getFaqs("offices"),
    getCounts(),
  ]);
  const countries = byCountry.map(({ name, iso2 }) => ({ name, iso2 }));

  return (
    <>
      <PageHero
        crumbs={[{ label: t.meta.title, href: "/offices" }]}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        body={fill(t.hero.body, { offices: counts.offices, countries: counts.officeCountries })}
        image="offices-hero"
      />

      <Section labelledBy="offices-list-title">
        <Container>
          <h2 id="offices-list-title" className="sr-only">
            {t.allLabel}
          </h2>
          <Suspense fallback={<OfficeGrid offices={offices} />}>
            <OfficesExplorer offices={offices} countries={countries} />
          </Suspense>
        </Container>
      </Section>

      {faqs.length > 0 && (
        <Section tone="paper" labelledBy="offices-faq-title">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <Eyebrow>{t.faqEyebrow}</Eyebrow>
                <Heading level={2} id="offices-faq-title" text={t.faqTitle} className="mt-5" />
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <FAQ faqs={faqs} />
              </div>
            </div>
          </Container>
        </Section>
      )}

      <CTABand eyebrow={t.cta.eyebrow} title={t.cta.title} body={t.cta.body} primary={primaryCta} />
    </>
  );
}
