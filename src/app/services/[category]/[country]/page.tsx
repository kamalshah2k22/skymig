import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Minus } from "lucide-react";
import { primaryCta } from "@/config/navigation";
import { servicesCopy } from "@/content/copy/services";
import {
  getAllOfferings,
  getDestinationOfferings,
  getFaqs,
  getOffering,
  getOfficesForCategory,
  type OfferingView,
} from "@/lib/data";
import type { TourOffering, VisaOffering } from "@/schemas/service";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { offeringServiceLd } from "@/lib/seo/jsonld";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Flag } from "@/components/ui/Flag";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { OfficeCard } from "@/components/sections/OfficeCard";
import { Disclaimer } from "@/components/sections/Disclaimer";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

const c = servicesCopy.offering;

export async function generateStaticParams() {
  return (await getAllOfferings()).map((o) => ({ category: o.category, country: o.destination }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[category]/[country]">): Promise<Metadata> {
  const { category, country } = await params;
  const o = await getOffering(category, country);
  if (!o) return {};
  return pageMetadata({ title: o.title, description: o.summary, path: o.href });
}

export default async function OfferingPage({
  params,
}: PageProps<"/services/[category]/[country]">) {
  const { category, country } = await params;
  const o = await getOffering(category, country);
  if (!o) notFound();

  const d = o.destinationEntity;
  const [siblings, offices, faqs] = await Promise.all([
    getDestinationOfferings(d.slug),
    getOfficesForCategory(o.category),
    getFaqs(`offering:${o.category}/${o.destination}`),
  ]);
  const others = siblings.filter((s) => s.href !== o.href);
  const contactHref = `/contact?category=${o.category}&country=${o.destination}`;

  return (
    <>
      <PageHero
        crumbs={[
          { label: c.breadcrumb, href: "/services" },
          { label: o.categoryEntity.name, href: `/services/${o.category}` },
          { label: d.name, href: o.href },
        ]}
        eyebrow={
          <span className="inline-flex items-center gap-2.5">
            <Flag flag={d.flag} />
            {o.categoryEntity.fullName}
          </span>
        }
        title={`${d.name}\n*${o.categoryEntity.name}*`}
        body={o.summary}
        image={d.image.hero}
        actions={
          <>
            <ButtonLink href={contactHref}>{primaryCta.label}</ButtonLink>
          </>
        }
      />

      <Highlights offering={o} />
      <Overview offering={o} />
      {o.kind === "visa" ? <VisaBody offering={o} /> : <TourBody offering={o} />}

      {/* Regulatory note and FAQ */}
      <Section tone={o.kind === "visa" ? "white" : "paper"} labelledBy="offering-faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>{c.faqEyebrow}</Eyebrow>
              <Heading level={2} id="offering-faq-title" text={c.faqTitle} className="mt-5" />
              <Disclaimer className="mt-10" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FAQ faqs={faqs} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Siblings and offices */}
      <Section tone={o.kind === "visa" ? "paper" : "white"} labelledBy="related-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            {others.length > 0 && (
              <div className="lg:col-span-5">
                <Eyebrow>{fill(c.siblingsEyebrow, { destination: d.name })}</Eyebrow>
                <Heading
                  level={2}
                  size="h3"
                  id="related-title"
                  text={fill(c.siblingsTitle, { destination: d.name })}
                  className="mt-5"
                />
                <ul className="mt-6 space-y-3">
                  {others.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-white p-5 transition-colors hover:border-ink"
                      >
                        <span>
                          <span className="block font-display text-h4 font-bold">
                            {s.categoryEntity.name}
                          </span>
                          <span className="mt-1 block text-small text-muted">{s.summary}</span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className={others.length > 0 ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-8"}>
              <Eyebrow>{c.officesEyebrow}</Eyebrow>
              <Heading
                level={2}
                size="h3"
                id={others.length > 0 ? undefined : "related-title"}
                text={fill(c.officesTitle, { category: o.categoryEntity.name })}
                className="mt-5"
              />
              <div className="mt-6 border-t border-line">
                {offices.map((office) => (
                  <OfficeCard key={office.slug} office={office} variant="related" />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CTABand
        eyebrow={o.title}
        title={fill(c.ctaTitle, { title: o.title })}
        body={c.ctaBody}
        primary={{ label: c.ctaPrimary, href: contactHref }}
        whatsappMessage={fill(c.whatsappMessage, { title: o.title })}
      />
      <JsonLd data={offeringServiceLd(o)} />
    </>
  );
}

/** Key facts strip directly under the hero. */
function Highlights({ offering }: { offering: OfferingView }) {
  return (
    <Container className="mt-10 md:mt-12">
      <dl
        aria-label={c.factsLabel}
        className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        {...ph(offering.meta)}
      >
        {offering.highlights.map((h) => (
          <div key={h.label} className="bg-white p-5 md:p-6">
            <dt className="text-small text-muted">{h.label}</dt>
            <dd className="mt-1 font-display text-h4 font-bold">{h.value}</dd>
          </div>
        ))}
        <div className="bg-white p-5 md:p-6">
          <dt className="text-small text-muted">{c.serviceLabel}</dt>
          <dd className="mt-1 font-display text-h4 font-bold">{offering.categoryEntity.name}</dd>
        </div>
      </dl>
    </Container>
  );
}

function Overview({ offering }: { offering: OfferingView }) {
  const d = offering.destinationEntity;
  return (
    <Section labelledBy="overview-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7" {...ph(offering.meta)}>
            <Eyebrow>{c.overviewEyebrow}</Eyebrow>
            <h2 id="overview-title" className="mt-5 text-h2">
              {offering.title}
            </h2>
            <div className="mt-8 max-w-prose space-y-5 text-lead text-muted">
              {offering.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <aside
            aria-labelledby="facts-title"
            className="lg:col-span-4 lg:col-start-9"
            {...ph(d.meta)}
          >
            <div className="rounded-lg bg-paper p-6 md:p-8">
              <h2 id="facts-title" className="flex items-center gap-2.5 text-h4 font-bold">
                <Flag flag={d.flag} />
                {fill(c.destinationFactsTitle, { destination: d.name })}
              </h2>
              <dl className="mt-6 divide-y divide-line">
                {d.facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-6 py-3 text-small">
                    <dt className="text-muted">{f.label}</dt>
                    <dd className="text-right font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {d.note && (
          <aside
            aria-labelledby="note-title"
            className="mt-16 rounded-lg border border-ink p-6 md:p-10"
            {...ph(d.note.meta)}
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <h2 id="note-title" className="text-h3 lg:col-span-4">
                {d.note.title}
              </h2>
              <div className="space-y-4 text-muted lg:col-span-7 lg:col-start-6">
                {d.note.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </aside>
        )}
      </Container>
    </Section>
  );
}

/** Visa pages lead with eligibility, process, documents and stages. */
function VisaBody({ offering }: { offering: VisaOffering }) {
  return (
    <>
      <Section tone="paper" labelledBy="process-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8" {...ph(offering.meta)}>
            <div className="lg:col-span-6">
              <Eyebrow>{c.processEyebrow}</Eyebrow>
              <Heading level={2} id="process-title" text={c.processTitle} className="mt-5" />
              <ProcessSteps steps={offering.process} layout="column" className="mt-12" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-lg bg-white p-6 md:p-8 lg:sticky lg:top-28">
                <Eyebrow>{c.eligibilityEyebrow}</Eyebrow>
                <Heading level={2} size="h3" text={c.eligibilityTitle} className="mt-5" />
                <ul className="mt-6 space-y-4">
                  {offering.eligibility.map((e) => (
                    <li key={e} className="flex gap-3">
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="mt-1 size-4 shrink-0 text-sky"
                      />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-5 text-small text-muted">
                  {c.eligibilityNote}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section labelledBy="documents-title">
        <Container>
          <SectionHeader
            id="documents-title"
            eyebrow={c.documentsEyebrow}
            title={c.documentsTitle}
            body={c.documentsNote}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" {...ph(offering.meta)}>
            {offering.documents.map((group, gi) => (
              <section
                key={group.title}
                aria-labelledby={`docs-${gi}`}
                className="rounded-lg border border-line p-6 md:p-8"
              >
                <h3 id={`docs-${gi}`} className="text-h4 font-bold">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-small">
                      <span
                        aria-hidden="true"
                        className="mt-1 size-3.5 shrink-0 rounded-[3px] border border-field"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="stages-title">
        <Container>
          <SectionHeader
            id="stages-title"
            eyebrow={c.stagesEyebrow}
            title={c.stagesTitle}
            body={c.stagesNote}
          />
          <ol
            className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line-dark bg-line-dark md:grid-cols-3"
            {...ph(offering.meta)}
          >
            {offering.stages.map((s, i) => (
              <li key={s.title} className="flex flex-col bg-ink p-6 md:p-8">
                <span className="text-small font-semibold text-muted-dark tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-h4 font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-dark">{s.body}</p>
                <p className="mt-auto border-t border-line-dark pt-5 text-small text-white/85">
                  <span className="text-sky-light">{c.typicalLabel} </span>
                  {s.typical}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}

/** Tour pages lead with the itinerary, inclusions and practical details. */
function TourBody({ offering }: { offering: TourOffering }) {
  return (
    <>
      <Section tone="paper" labelledBy="itinerary-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8" {...ph(offering.meta)}>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>{c.itineraryEyebrow}</Eyebrow>
                <Heading level={2} id="itinerary-title" text={c.itineraryTitle} className="mt-5" />
                <p className="mt-6 font-display text-h3 font-bold">{offering.duration}</p>
                <p className="mt-4 text-small text-muted">{c.tourNote}</p>
              </div>
            </div>
            <ol className="lg:col-span-7 lg:col-start-6">
              {offering.itinerary.map((day) => (
                <li
                  key={day.day}
                  className="grid gap-2 border-t border-line py-6 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <span className="text-small font-semibold tracking-[0.08em] text-muted uppercase">
                    {day.day}
                  </span>
                  <div>
                    <h3 className="text-h4 font-bold">{day.title}</h3>
                    <p className="mt-2 text-muted">{day.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section labelledBy="inclusions-title">
        <Container>
          <h2 id="inclusions-title" className="sr-only">
            {c.inclusionsTitle}
          </h2>
          <div className="grid gap-6 lg:grid-cols-2" {...ph(offering.meta)}>
            <div className="rounded-lg border border-ink p-6 md:p-10">
              <h3 className="text-h3">{c.inclusionsTitle}</h3>
              <ul className="mt-6 space-y-4">
                {offering.inclusions.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-1 size-4 shrink-0 text-sky"
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line p-6 md:p-10">
              <h3 className="text-h3">{c.exclusionsTitle}</h3>
              <ul className="mt-6 space-y-4 text-muted">
                {offering.exclusions.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Minus aria-hidden="true" strokeWidth={1.75} className="mt-1 size-4 shrink-0" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3" {...ph(offering.meta)}>
            <div className="rounded-lg bg-paper p-6 md:p-8">
              <h3 className="text-h4 font-bold">{c.groupTitle}</h3>
              <p className="mt-3 font-display text-h3 font-bold">{offering.groupSize}</p>
            </div>
            <div className="rounded-lg bg-paper p-6 md:p-8">
              <h3 className="text-h4 font-bold">{c.seasonsTitle}</h3>
              <dl className="mt-3 space-y-3 text-small">
                {offering.seasons.map((s) => (
                  <div key={s.label}>
                    <dt className="font-semibold">{s.label}</dt>
                    <dd className="text-muted">{s.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-lg bg-paper p-6 md:p-8">
              <h3 className="text-h4 font-bold">{c.travelDocsTitle}</h3>
              <ul className="mt-3 space-y-2 text-small text-muted">
                {offering.travelDocuments.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
