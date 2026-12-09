import { aboutCopy as a } from "@/content/copy/about";
import { aboutSections, primaryCta } from "@/config/navigation";
import {
  getCategories,
  getAllOfferings,
  getFaqs,
  getLeadership,
  getPartners,
  getSite,
  getTimeline,
  getValues,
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
import { PageHero } from "@/components/sections/PageHero";
import { AboutNav } from "@/components/sections/AboutNav";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { Timeline } from "@/components/sections/Timeline";
import { StatsBand } from "@/components/sections/StatsBand";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export const metadata = pageMetadata({
  title: a.meta.title,
  description: a.meta.description,
  path: "/about",
});

/** Sections sit below the sticky header and the in-page nav, so anchors need extra offset. */
const anchor = "scroll-mt-32";

export default async function AboutPage() {
  const [site, categories, offerings, values, timeline, people, partners, faqs, stats] =
    await Promise.all([
      getSite(),
      getCategories(),
      getAllOfferings(),
      getValues(),
      getTimeline(),
      getLeadership(),
      getPartners(),
      getFaqs("about"),
      getStats(),
    ]);
  const counts = getCounts();
  const tokens = {
    founded: site.foundedYear,
    offices: counts.offices,
    countries: counts.officeCountries,
    categories: counts.categories,
  };
  const navItems = aboutSections.filter((s) => s.id !== "faq" || faqs.length > 0);

  return (
    <>
      <PageHero
        crumbs={[{ label: a.meta.title, href: "/about" }]}
        eyebrow={a.hero.eyebrow}
        title={a.hero.title}
        body={fill(a.hero.body, tokens)}
        image="about-hero"
      />

      <div className="mt-section-sm">
        <AboutNav items={navItems} label={a.navLabel} />
      </div>

      {/* Story */}
      <Section id="story" labelledBy="story-title" className={anchor}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-6" {...ph(a.story.meta)}>
              <Eyebrow index={1}>{a.story.eyebrow}</Eyebrow>
              <Heading level={2} id="story-title" text={a.story.title} className="mt-5" />
              <div className="mt-8 max-w-prose space-y-5 text-muted">
                {a.story.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{fill(p, tokens)}</p>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line lg:col-span-5 lg:col-start-8">
              <Photo id="about-story" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission and vision */}
      <Section id="mission" tone="paper" labelledBy="mission-title" className={anchor}>
        <Container>
          <Eyebrow index={2}>{a.mission.eyebrow}</Eyebrow>
          <Heading level={2} id="mission-title" text={a.mission.title} className="mt-5" />
          <div
            className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2"
            {...ph(a.mission.meta)}
          >
            {a.mission.items.map((m) => (
              <div key={m.label} className="bg-white p-8 md:p-10">
                <h3 className="text-small font-semibold tracking-wide text-muted uppercase">
                  {m.label}
                </h3>
                <p className="mt-5 font-display text-h3 font-bold">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section id="values" labelledBy="values-title" className={anchor}>
        <Container>
          <SectionHeader
            id="values-title"
            eyebrow={a.values.eyebrow}
            index={3}
            title={a.values.title}
            body={a.values.body}
          />
          <ul className="mt-12 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="border-b border-line py-8 lg:border-b-0" {...ph(v.meta)}>
                <p className="text-small text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-h4 font-bold">{v.title}</h3>
                <p className="mt-3 text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* What we do */}
      <Section id="what-we-do" tone="ink" labelledBy="what-title" className={anchor}>
        <Container>
          <SectionHeader
            id="what-title"
            eyebrow={a.whatWeDo.eyebrow}
            index={4}
            title={fill(a.whatWeDo.title, tokens)}
            body={a.whatWeDo.body}
            link={{ label: a.whatWeDo.link, href: "/services" }}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {categories.map((c, i) => (
              <li key={c.slug}>
                <CategoryCard
                  category={c}
                  variant="compact"
                  index={i + 1}
                  chips={offerings
                    .filter((o) => o.category === c.slug)
                    .map((o) => ({
                      label: o.destinationEntity.name,
                      href: o.href,
                      flag: o.destinationEntity.flag,
                    }))}
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Journey */}
      <Section id="journey" labelledBy="journey-title" className={anchor}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow index={5}>{a.journey.eyebrow}</Eyebrow>
              <Heading level={2} id="journey-title" text={a.journey.title} className="mt-5" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Timeline items={timeline} />
            </div>
          </div>
          <h3 className="sr-only">{a.stats.label}</h3>
          <StatsBand stats={stats} className="mt-section-sm" />
        </Container>
      </Section>

      {/* Leadership */}
      <Section id="leadership" tone="paper" labelledBy="leadership-title" className={anchor}>
        <Container>
          <SectionHeader
            id="leadership-title"
            eyebrow={a.leadership.eyebrow}
            index={6}
            title={a.leadership.title}
            body={a.leadership.body}
          />
          <LeadershipGrid people={people} variant="full" className="mt-12" />
        </Container>
      </Section>

      {/* Partners: only rendered when real partner data exists */}
      {partners.length > 0 && (
        <Section labelledBy="partners-title">
          <Container>
            <SectionHeader
              id="partners-title"
              eyebrow={a.partners.eyebrow}
              title={a.partners.title}
              layout="stacked"
            />
            <ul className="mt-10 grid gap-x-8 border-t border-line md:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => (
                <li key={p.name} className="border-b border-line py-6">
                  <h3 className="text-h4 font-bold">
                    {p.url ? (
                      <a href={p.url} rel="noopener" className="hover:text-sky">
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p className="mt-2 text-small text-muted">{p.description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <Section id="faq" labelledBy="about-faq-title" className={anchor}>
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <Eyebrow index={7}>{a.faq.eyebrow}</Eyebrow>
                <Heading level={2} id="about-faq-title" text={a.faq.title} className="mt-5" />
                <ArrowLink href="/contact" className="mt-8">
                  {primaryCta.label}
                </ArrowLink>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <FAQ faqs={faqs} />
              </div>
            </div>
          </Container>
        </Section>
      )}

      <CTABand
        eyebrow={a.cta.eyebrow}
        title={a.cta.title}
        body={a.cta.body}
        primary={primaryCta}
        layout="stacked"
      />
    </>
  );
}
