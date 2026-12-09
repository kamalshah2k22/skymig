import { content } from "@/content";
import type { Category, Offering } from "@/schemas/service";
import type { Destination } from "@/schemas/destination";
import type { Office } from "@/schemas/office";
import type { Faq, FaqScope } from "@/schemas/company";

/**
 * Data access layer. Every page and component reads content through these
 * functions. They are async by design: replacing static content with an API or
 * database later changes this file only. Return values are validated content.
 */

export type OfferingView = Offering & {
  destinationEntity: Destination;
  categoryEntity: Category;
  href: string;
  title: string;
};

function byOrder(a: Category, b: Category) {
  return a.order - b.order;
}

function toView(o: Offering): OfferingView {
  // Cross-references are validated at load time, so these lookups always succeed.
  const destinationEntity = content.destinations.find((d) => d.slug === o.destination)!;
  const categoryEntity = content.categories.find((c) => c.slug === o.category)!;
  return {
    ...o,
    destinationEntity,
    categoryEntity,
    href: offeringHref(o.category, o.destination),
    title: `${destinationEntity.name} ${categoryEntity.name}`,
  };
}

export const categoryHref = (category: string) => `/services/${category}`;
export const offeringHref = (category: string, destination: string) =>
  `/services/${category}/${destination}`;
export const officeHref = (slug: string) => `/offices/${slug}`;

export async function getSite() {
  return content.site;
}

export async function getCategories(): Promise<Category[]> {
  return [...content.categories].sort(byOrder);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return content.categories.find((c) => c.slug === slug);
}

export async function getAllOfferings(): Promise<OfferingView[]> {
  const order = new Map(content.categories.map((c) => [c.slug, c.order]));
  return content.offerings
    .map(toView)
    .sort((a, b) => (order.get(a.category) ?? 0) - (order.get(b.category) ?? 0));
}

export async function getOfferingsByCategory(category: string): Promise<OfferingView[]> {
  return content.offerings.filter((o) => o.category === category).map(toView);
}

export async function getOffering(
  category: string,
  destination: string,
): Promise<OfferingView | undefined> {
  const o = content.offerings.find((x) => x.category === category && x.destination === destination);
  return o ? toView(o) : undefined;
}

export async function getDestinations(): Promise<Destination[]> {
  return content.destinations;
}

export async function getDestinationBySlug(slug: string): Promise<Destination | undefined> {
  return content.destinations.find((d) => d.slug === slug);
}

/** All offerings for a destination across categories, e.g. USA: Visit, Immigration, Study. */
export async function getDestinationOfferings(destination: string): Promise<OfferingView[]> {
  const all = await getAllOfferings();
  return all.filter((o) => o.destination === destination);
}

export async function getOffices(): Promise<Office[]> {
  const roleOrder = { head: 0, regional: 1, branch: 2 } as const;
  return [...content.offices].sort((a, b) => roleOrder[a.role] - roleOrder[b.role]);
}

export async function getHeadOffice(): Promise<Office> {
  return content.offices.find((o) => o.role === "head")!;
}

export type OfficeCountry = { name: string; iso2: string; offices: Office[] };

/** Offices grouped by country, head office country first. */
export async function getOfficesByCountry(): Promise<OfficeCountry[]> {
  const groups = new Map<string, OfficeCountry>();
  for (const office of await getOffices()) {
    const g = groups.get(office.country.iso2) ?? { ...office.country, offices: [] };
    g.offices.push(office);
    groups.set(office.country.iso2, g);
  }
  return [...groups.values()];
}

export async function getOfficeBySlug(slug: string): Promise<Office | undefined> {
  return content.offices.find((o) => o.slug === slug);
}

export async function getOfficesForCategory(category: string): Promise<Office[]> {
  return (await getOffices()).filter((o) => o.categories.includes(category));
}

export async function getLeadership() {
  return content.leadership;
}

export async function getTimeline() {
  return [...content.timeline].sort((a, b) => a.year - b.year);
}

export async function getValues() {
  return content.values;
}

/** Only real partners are ever returned. */
export async function getPartners() {
  return content.partners.filter((p) => !p.meta.placeholder);
}

export async function getFaqs(scope: FaqScope): Promise<Faq[]> {
  return content.faqs.filter((f) => f.scopes.includes(scope));
}
