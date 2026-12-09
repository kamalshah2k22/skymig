import { z } from "zod";
import { site } from "@/config/site";
import { destinationSchema } from "@/schemas/destination";
import { categorySchema, offeringSchema } from "@/schemas/service";
import { officeSchema } from "@/schemas/office";
import {
  faqSchema,
  manualStatSchema,
  milestoneSchema,
  partnerSchema,
  personSchema,
  valueSchema,
} from "@/schemas/company";
import { imageSchema } from "@/schemas/image";
import { siteSchema } from "@/schemas/site";
import { destinations } from "./destinations";
import { categories } from "./categories";
import { offerings } from "./offerings";
import { offices } from "./offices";
import { leadership } from "./leadership";
import { timeline } from "./timeline";
import { values } from "./values";
import { partners } from "./partners";
import { manualStats } from "./stats";
import { faqs } from "./faqs";
import { images } from "./images";

/**
 * Parses every content module against its schema and checks cross-references.
 * Imported by src/lib/data.ts, so invalid content fails `next build`,
 * and by scripts/validate-content.ts for a fast standalone check.
 */
function load() {
  const parsed = {
    site: siteSchema.parse(site),
    destinations: z.array(destinationSchema).parse(destinations),
    categories: z.array(categorySchema).parse(categories),
    offerings: z.array(offeringSchema).parse(offerings),
    offices: z.array(officeSchema).parse(offices),
    leadership: z.array(personSchema).parse(leadership),
    timeline: z.array(milestoneSchema).parse(timeline),
    values: z.array(valueSchema).parse(values),
    partners: z.array(partnerSchema).parse(partners),
    manualStats: z.array(manualStatSchema).parse(manualStats),
    faqs: z.array(faqSchema).parse(faqs),
    images: z.record(z.string(), imageSchema).parse(images),
  };
  const errors = crossCheck(parsed);
  if (errors.length) {
    throw new Error(`Content validation failed:\n- ${errors.join("\n- ")}`);
  }
  return parsed;
}

export type Content = ReturnType<typeof load>;

function duplicates(values: string[]): string[] {
  return values.filter((v, i) => values.indexOf(v) !== i);
}

function crossCheck(c: Omit<Content, never>): string[] {
  const errors: string[] = [];
  const categorySlugs = new Set(c.categories.map((x) => x.slug));
  const destinationSlugs = new Set(c.destinations.map((x) => x.slug));
  const imageKeys = new Set(Object.keys(c.images));

  for (const [label, list] of [
    ["destination slug", c.destinations.map((x) => x.slug)],
    ["category slug", c.categories.map((x) => x.slug)],
    ["office slug", c.offices.map((x) => x.slug)],
    ["person slug", c.leadership.map((x) => x.slug)],
    ["FAQ id", c.faqs.map((x) => x.id)],
    ["offering", c.offerings.map((x) => `${x.category}/${x.destination}`)],
    [
      "office phone number",
      c.offices.flatMap((o) =>
        [...o.phones, ...(o.whatsapp ? [o.whatsapp] : [])].map((p) => p.e164),
      ),
    ],
    ["image file", Object.values(c.images).map((x) => x.file)],
  ] as const) {
    for (const d of new Set(duplicates([...list]))) errors.push(`Duplicate ${label}: ${d}`);
  }

  for (const o of c.offerings) {
    if (!categorySlugs.has(o.category))
      errors.push(`Offering ${o.destination} references unknown category ${o.category}`);
    if (!destinationSlugs.has(o.destination))
      errors.push(`Offering in ${o.category} references unknown destination ${o.destination}`);
  }
  for (const cat of c.categories) {
    if (!c.offerings.some((o) => o.category === cat.slug))
      errors.push(`Category ${cat.slug} has no offerings`);
    if (!imageKeys.has(cat.image))
      errors.push(`Category ${cat.slug} uses unknown image ${cat.image}`);
    for (const link of cat.connectsTo) {
      if (!categorySlugs.has(link.category))
        errors.push(`Category ${cat.slug} connects to unknown ${link.category}`);
    }
  }
  for (const d of c.destinations) {
    for (const key of [d.image.hero, d.image.card]) {
      if (!imageKeys.has(key)) errors.push(`Destination ${d.slug} uses unknown image ${key}`);
    }
  }
  for (const office of c.offices) {
    for (const cat of office.categories) {
      if (!categorySlugs.has(cat))
        errors.push(`Office ${office.slug} handles unknown category ${cat}`);
    }
  }
  const heads = c.offices.filter((o) => o.role === "head");
  if (heads.length !== 1) errors.push(`Exactly one head office is required, found ${heads.length}`);

  const first = [...c.timeline].sort((a, b) => a.year - b.year)[0];
  if (first && first.year !== c.site.foundedYear) {
    errors.push(
      `First timeline year (${first.year}) must equal site.foundedYear (${c.site.foundedYear})`,
    );
  }
  if (c.leadership.filter((p) => p.featured).length > 3)
    errors.push("At most three leaders can be featured");

  const validScopes = new Set<string>([
    "home",
    "services",
    "about",
    "contact",
    "offices",
    ...c.categories.map((x) => `category:${x.slug}`),
    ...c.offerings.map((x) => `offering:${x.category}/${x.destination}`),
  ]);
  for (const faq of c.faqs) {
    for (const s of faq.scopes)
      if (!validScopes.has(s)) errors.push(`FAQ ${faq.id} has unknown scope ${s}`);
  }
  return errors;
}

export const content: Content = load();
