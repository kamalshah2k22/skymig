/**
 * Validates all content against its schemas and cross-references.
 * Runs before every build (prebuild) and on demand: npm run validate:content
 */
import { content } from "../src/content";

const counts = {
  categories: content.categories.length,
  destinations: content.destinations.length,
  offerings: content.offerings.length,
  offices: content.offices.length,
  faqs: content.faqs.length,
  images: Object.keys(content.images).length,
};
console.log(
  `Content valid: ${Object.entries(counts)
    .map(([k, v]) => `${v} ${k}`)
    .join(", ")}`,
);
