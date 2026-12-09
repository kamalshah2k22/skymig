import type { ContactFormOptions } from "@/components/sections/ContactForm";
import { getAllOfferings, getCategories, getOffices } from "./data";

/** Builds the serializable option lists for the enquiry form from content. */
export async function getContactFormOptions(): Promise<ContactFormOptions> {
  const [categories, offerings, offices] = await Promise.all([
    getCategories(),
    getAllOfferings(),
    getOffices(),
  ]);
  const destinations: ContactFormOptions["destinations"] = {};
  for (const c of categories) {
    destinations[c.slug] = offerings
      .filter((o) => o.category === c.slug)
      .map((o) => ({ slug: o.destination, name: o.destinationEntity.name }));
  }
  return {
    categories: categories.map((c) => ({ slug: c.slug, name: c.fullName })),
    destinations,
    offices: offices.map((o) => ({ slug: o.slug, label: `${o.city}, ${o.country.name}` })),
  };
}

/** Development builds explain a missing email configuration in more detail. */
export const showDevHints = process.env.NODE_ENV !== "production";
