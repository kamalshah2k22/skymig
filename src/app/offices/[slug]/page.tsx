import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { officesCopy } from "@/content/copy/offices";
import { roleLabel } from "@/content/copy/common";
import {
  getCategories,
  getOfficeBySlug,
  getOffices,
  getOfferingsByCategory,
  officeHref,
  categoryHref,
} from "@/lib/data";
import { getContactFormOptions, showDevHints } from "@/lib/contact-options";
import { whatsappUrl } from "@/lib/contact";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { officeLd } from "@/lib/seo/jsonld";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CountryChips } from "@/components/sections/CountryChips";
import { Monogram } from "@/components/sections/Monogram";
import { ContactForm } from "@/components/sections/ContactForm";
import { OfficeCard } from "@/components/sections/OfficeCard";

const t = officesCopy.detail;

export async function generateStaticParams() {
  return (await getOffices()).map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/offices/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const office = await getOfficeBySlug(slug);
  if (!office) return {};
  return pageMetadata({
    title: `${office.city} office`,
    description: `SKYMIG ${office.city}, ${office.country.name}. Address, phone, email, opening hours and the services this office advises on.`,
    path: officeHref(office.slug),
  });
}

export default async function OfficePage({ params }: PageProps<"/offices/[slug]">) {
  const { slug } = await params;
  const office = await getOfficeBySlug(slug);
  if (!office) notFound();

  const [allOffices, categories, options] = await Promise.all([
    getOffices(),
    getCategories(),
    getContactFormOptions(),
  ]);
  const services = await Promise.all(
    categories
      .filter((c) => office.categories.includes(c.slug))
      .map(async (c) => ({ category: c, offerings: await getOfferingsByCategory(c.slug) })),
  );
  const related = allOffices
    .filter((o) => o.slug !== office.slug)
    .sort((a, b) => Number(b.region === office.region) - Number(a.region === office.region))
    .slice(0, 4);
  const showMap = !office.meta.placeholder && office.geo;

  return (
    <>
      <PageHero
        crumbs={[
          { label: officesCopy.index.meta.title, href: "/offices" },
          { label: office.city, href: officeHref(office.slug) },
        ]}
        eyebrow={`${office.country.name} · ${roleLabel[office.role]}`}
        title={`${office.city}\n*${t.eyebrowSuffix}*`}
        body={office.intro}
      />

      {/* Contact details */}
      <Section tone="paper" labelledBy="office-contact-title" spacing="small">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8" {...ph(office.meta)}>
            <div className="lg:col-span-5">
              <h2 id="office-contact-title" className="text-h3">
                {t.contactTitle}
              </h2>
              <dl className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <dt>
                    <span className="sr-only">{t.address}</span>
                    <MapPin
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-1 size-5 text-muted"
                    />
                  </dt>
                  <dd>
                    <address className="not-italic">
                      {office.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt>
                    <span className="sr-only">{t.phone}</span>
                    <Phone
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-1 size-5 text-muted"
                    />
                  </dt>
                  <dd className="space-y-1">
                    {office.phones.map((p) => (
                      <span key={p.e164} className="block">
                        <a href={`tel:${p.e164}`} className="font-semibold hover:text-sky">
                          {p.display}
                        </a>
                        <span className="ml-2 text-small text-muted">{p.label}</span>
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt>
                    <span className="sr-only">{t.email}</span>
                    <Mail aria-hidden="true" strokeWidth={1.5} className="mt-1 size-5 text-muted" />
                  </dt>
                  <dd>
                    <a href={`mailto:${office.email}`} className="font-semibold hover:text-sky">
                      {office.email}
                    </a>
                  </dd>
                </div>
              </dl>
              {office.whatsapp && (
                <ButtonLink
                  href={whatsappUrl(office.whatsapp.e164)}
                  external
                  variant="secondary"
                  className="mt-8"
                >
                  <WhatsAppIcon className="size-4" />
                  {t.whatsapp}
                </ButtonLink>
              )}
            </div>
            <div className="lg:col-span-3 lg:col-start-7">
              <h3 className="flex items-center gap-2 text-h4 font-bold">
                <Clock aria-hidden="true" strokeWidth={1.5} className="size-5 text-muted" />
                {t.hours}
              </h3>
              <dl className="mt-6 divide-y divide-line border-y border-line text-small">
                {office.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted">{h.days}</dt>
                    <dd className="font-semibold">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <h3 className="text-h4 font-bold">{t.teamTitle}</h3>
              <div className="mt-6 flex items-center gap-4">
                <Monogram name={office.teamContact.name} />
                <div>
                  <p className="font-semibold">{office.teamContact.name}</p>
                  <p className="text-small text-muted">{office.teamContact.role}</p>
                </div>
              </div>
              <p className="mt-4 text-small text-muted">{t.teamBody}</p>
            </div>
          </div>
          {showMap && office.geo && (
            <div className="mt-12">
              <h3 className="sr-only">{t.mapTitle}</h3>
              <div className="relative aspect-[16/7] overflow-hidden rounded-lg border border-line">
                <iframe
                  title={`${t.mapTitle}: ${office.city}`}
                  loading="lazy"
                  className="absolute inset-0 size-full"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${office.geo.lng - 0.01},${office.geo.lat - 0.006},${office.geo.lng + 0.01},${office.geo.lat + 0.006}&marker=${office.geo.lat},${office.geo.lng}`}
                />
              </div>
              {office.mapUrl && (
                <ArrowLink href={office.mapUrl} className="mt-4">
                  {t.mapLink}
                </ArrowLink>
              )}
            </div>
          )}
        </Container>
      </Section>

      {/* Services at this office */}
      <Section labelledBy="office-services-title">
        <Container>
          <Eyebrow>{t.servicesEyebrow}</Eyebrow>
          <Heading level={2} id="office-services-title" text={t.servicesTitle} className="mt-5" />
          <ul className="mt-10 grid gap-x-8 border-t border-line md:grid-cols-2">
            {services.map(({ category, offerings }) => (
              <li key={category.slug} className="border-b border-line py-8">
                <h3 className="text-h4 font-bold">
                  <Link href={categoryHref(category.slug)} className="hover:text-sky">
                    {category.fullName}
                  </Link>
                </h3>
                <p className="mt-2 max-w-prose text-small text-muted">{category.descriptor}</p>
                <CountryChips
                  className="mt-5"
                  label={category.fullName}
                  items={offerings.map((o) => ({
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

      {/* Enquiry form */}
      <Section tone="paper" labelledBy="office-form-title" id="enquiry">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>{t.formEyebrow}</Eyebrow>
              <Heading
                level={2}
                id="office-form-title"
                text={fill(t.formTitle, { city: office.city })}
                className="mt-5"
              />
              <p className="mt-6 text-muted">{fill(t.formBody, { city: office.city })}</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ContactForm
                options={options}
                initial={{ office: office.slug }}
                showDevHints={showDevHints}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Related offices */}
      <Section labelledBy="related-title" spacing="small">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>{t.relatedEyebrow}</Eyebrow>
              <Heading
                level={2}
                size="h3"
                id="related-title"
                text={t.relatedTitle}
                className="mt-5"
              />
            </div>
            <div className="border-t border-line lg:col-span-7 lg:col-start-6">
              {related.map((o) => (
                <OfficeCard key={o.slug} office={o} variant="related" />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {officeLd(office) && <JsonLd data={officeLd(office)!} />}
    </>
  );
}
