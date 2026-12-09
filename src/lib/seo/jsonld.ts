import { site, siteUrl } from "@/config/site";
import type { Faq } from "@/schemas/company";
import type { Office } from "@/schemas/office";
import type { Category } from "@/schemas/service";
import type { OfferingView } from "@/lib/data";

/**
 * Structured data builders. Rule: never emit placeholder values. Each builder
 * includes only fields backed by real data and returns null when nothing real remains.
 */

const abs = (path: string) => `${siteUrl}${path}`;

/** Organization: brand name, URL and logo are real. Contact facts join only when confirmed. */
export function organizationLd() {
  const real = !site.meta.placeholder;
  const realSocials = site.socials.filter((s) => !s.meta.placeholder).map((s) => s.url);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: siteUrl,
    logo: abs("/brand/skymig-logo.svg"),
    ...(real
      ? {
          legalName: site.legalName,
          email: site.contact.email,
          telephone: site.contact.phone.e164,
          foundingDate: String(site.foundedYear),
        }
      : {}),
    ...(realSocials.length ? { sameAs: realSocials } : {}),
  };
}

export function breadcrumbLd(items: Array<{ label: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  };
}

export function faqLd(faqs: Faq[]) {
  const real = faqs.filter((f) => !f.meta.placeholder);
  if (!real.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: real.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

const provider = { "@type": "Organization", name: site.name, url: siteUrl };

export function categoryServiceLd(category: Category) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: category.fullName,
    serviceType: category.name,
    url: abs(`/services/${category.slug}`),
    provider,
    ...(category.meta.placeholder ? {} : { description: category.overview[0] }),
  };
}

export function offeringServiceLd(o: OfferingView) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: o.title,
    serviceType: o.categoryEntity.name,
    url: abs(o.href),
    areaServed: o.destinationEntity.name,
    provider,
    ...(o.meta.placeholder ? {} : { description: o.summary }),
  };
}

/** LocalBusiness only for offices whose data is fully real. */
export function officeLd(office: Office) {
  if (office.meta.placeholder) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.name} ${office.city}`,
    url: abs(`/offices/${office.slug}`),
    email: office.email,
    telephone: office.phones[0]?.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address.slice(0, -1).join(", "),
      addressLocality: office.city,
      addressCountry: office.country.iso2,
    },
    ...(office.geo
      ? { geo: { "@type": "GeoCoordinates", latitude: office.geo.lat, longitude: office.geo.lng } }
      : {}),
    parentOrganization: provider,
  };
}
