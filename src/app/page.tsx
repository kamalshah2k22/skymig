import { homeCopy } from "@/content/copy/home";
import {
  getAllOfferings,
  getCategories,
  getDestinations,
  getFaqs,
  getLeadership,
  getOffices,
  getOfficesByCountry,
} from "@/lib/data";
import { getCounts, getStats } from "@/lib/stats";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { HomeHero } from "@/components/sections/HomeHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { StatsBand } from "@/components/sections/StatsBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FeatureList } from "@/components/sections/FeatureList";
import { WorldMap } from "@/components/sections/WorldMap";
import { OfficeTabs } from "@/components/sections/OfficeTabs";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export const metadata = pageMetadata({ description: homeCopy.meta.description, path: "/" });

export default async function HomePage() {
  const c = homeCopy;
  const [categories, offerings, destinations, offices, officeCountries, leadership, faqs, stats] =
    await Promise.all([
      getCategories(),
      getAllOfferings(),
      getDestinations(),
      getOffices(),
      getOfficesByCountry(),
      getLeadership(),
      getFaqs("home"),
      getStats(),
    ]);
  const counts = getCounts();

  // Destination strip: every destination, those with the most services first.
  const featured = destinations
    .map((d) => ({ destination: d, offerings: offerings.filter((o) => o.destination === d.slug) }))
    .filter((x) => x.offerings.length > 0)
    .sort((a, b) => b.offerings.length - a.offerings.length);

  // Editorial layout for the services band: wide and narrow cards alternate by row.
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

  return (
    <>
      <HomeHero />

      {/* 2. Intro and pillars */}
      <Section labelledBy="intro-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7" {...ph(c.intro.meta)}>
              <Eyebrow index={1}>{c.intro.eyebrow}</Eyebrow>
              <Heading level={2} id="intro-title" text={c.intro.title} className="mt-5" />
              <div className="mt-8 max-w-prose space-y-5 text-lead text-muted">
                {c.intro.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="relative hidden aspect-[4/5] overflow-hidden rounded-lg lg:col-span-4 lg:col-start-9 lg:block">
              <Photo id="home-intro" sizes="(min-width: 1024px) 30vw, 0px" />
            </div>
          </div>
          <ul className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
            {c.intro.pillars.map((p) => (
              <li key={p.title} data-reveal>
                <h3 className="text-h4 font-bold">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3. Service categories */}
      <Section tone="ink" labelledBy="services-title">
        <Container>
          <SectionHeader
            id="services-title"
            index={2}
            eyebrow={c.services.eyebrow}
            title={c.services.title}
            body={c.services.body}
            link={{ label: c.services.link, href: "/services" }}
          />
          <div className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                variant="editorial"
                index={i + 1}
                className={spans[i % spans.length]}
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

      {/* 3b. Destinations */}
      <Section labelledBy="destinations-title">
        <Container>
          <SectionHeader
            id="destinations-title"
            index={3}
            eyebrow={c.destinations.eyebrow}
            title={c.destinations.title}
            body={c.destinations.body}
          />
        </Container>
        <div className="mx-auto mt-14 max-w-site">
          <ul
            aria-label={c.destinations.eyebrow}
            className="flex snap-x snap-mandatory scroll-px-gutter [scrollbar-width:thin] gap-5 overflow-x-auto px-gutter pb-4"
          >
            {featured.map(({ destination, offerings: list }) => (
              <li
                key={destination.slug}
                className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-[23%]"
              >
                <DestinationCard
                  destination={destination}
                  href={list[0]!.href}
                  services={list.map((o) => o.categoryEntity.name)}
                  variant="portrait"
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 72vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. By the numbers */}
      <Section tone="paper" spacing="small" labelledBy="stats-title">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow index={4}>{c.stats.eyebrow}</Eyebrow>
              <Heading level={2} size="h3" id="stats-title" text={c.stats.title} className="mt-5" />
            </div>
          </div>
          <StatsBand stats={stats} className="mt-12" />
        </Container>
      </Section>

      {/* 5. How we work */}
      <Section labelledBy="process-title">
        <Container>
          <SectionHeader
            id="process-title"
            index={5}
            eyebrow={c.process.eyebrow}
            title={c.process.title}
            layout="stacked"
          />
          <div {...ph(c.process.meta)}>
            <ProcessSteps steps={c.process.steps} className="mt-16" />
          </div>
        </Container>
      </Section>

      {/* 6. Why SKYMIG */}
      <Section tone="paper" labelledBy="why-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow index={6}>{c.why.eyebrow}</Eyebrow>
                <Heading level={2} id="why-title" text={c.why.title} className="mt-5" />
                <div className="relative mt-10 hidden aspect-[3/4] overflow-hidden rounded-lg lg:block">
                  <Photo id="home-why" sizes="(min-width: 1024px) 28vw, 0px" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6" {...ph(c.why.meta)}>
              <FeatureList items={c.why.items} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. Global presence */}
      <Section tone="charcoal" labelledBy="presence-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Eyebrow index={7}>{c.presence.eyebrow}</Eyebrow>
              <Heading level={2} id="presence-title" text={c.presence.title} className="mt-5" />
              <p className="mt-6 max-w-prose text-lead text-muted-dark">
                {fill(c.presence.body, {
                  offices: counts.offices,
                  countries: counts.officeCountries,
                  regions: counts.officeRegions,
                })}
              </p>
              <ArrowLink href="/offices" className="mt-8">
                {c.presence.link}
              </ArrowLink>
            </div>
            <div className="lg:col-span-7">
              <WorldMap offices={offices} />
            </div>
          </div>
          <div className="mt-14">
            <OfficeTabs
              offices={offices}
              countries={officeCountries.map((g) => ({ name: g.name, iso2: g.iso2 }))}
              allLabel={c.presence.allLabel}
              label={c.presence.eyebrow}
            />
          </div>
        </Container>
      </Section>

      {/* 8. Leadership teaser */}
      <Section labelledBy="leadership-title">
        <Container>
          <SectionHeader
            id="leadership-title"
            index={8}
            eyebrow={c.leadership.eyebrow}
            title={c.leadership.title}
            body={c.leadership.body}
            link={{ label: c.leadership.link, href: "/about#leadership" }}
          />
          <LeadershipGrid
            people={leadership.filter((p) => p.featured)}
            variant="teaser"
            className="mt-14"
          />
        </Container>
      </Section>

      {/* 9. FAQ */}
      <Section tone="paper" labelledBy="faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow index={9}>{c.faq.eyebrow}</Eyebrow>
              <Heading level={2} id="faq-title" text={c.faq.title} className="mt-5" />
              <p className="mt-6 text-muted">{c.faq.body}</p>
              <ArrowLink href="/contact" className="mt-6">
                {c.faq.link}
              </ArrowLink>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FAQ faqs={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Closing CTA */}
      <CTABand eyebrow={c.cta.eyebrow} title={c.cta.title} body={c.cta.body} />
    </>
  );
}
