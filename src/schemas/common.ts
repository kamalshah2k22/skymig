import { z } from "zod";

/** Lowercase URL slug: letters, digits and single hyphens. */
export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slugs must be lowercase words joined by hyphens");

/** ISO 3166-1 alpha-2 code, used for flags and country grouping. */
export const iso2Schema = z.string().regex(/^[A-Z]{2}$/, "Use an uppercase ISO alpha-2 code");

/**
 * Placeholder tracking. Every business record carries one.
 * - placeholder: true while any part of the record is not real data.
 * - note: what real data replaces it (shown by `npm run check:placeholders`).
 * - fields: optional list of the specific fields still placeholder, when only part is.
 */
export const metaSchema = z.object({
  placeholder: z.boolean(),
  note: z.string().min(1).optional(),
  fields: z.array(z.string()).optional(),
});
export type Meta = z.infer<typeof metaSchema>;

/** A real (confirmed) record. Use for owner-confirmed structure. */
export const REAL: Meta = { placeholder: false };

/** Shorthand for a placeholder record with a replacement note. */
export function placeholder(note: string, fields?: string[]): Meta {
  return { placeholder: true, note, ...(fields ? { fields } : {}) };
}

export const regionSchema = z.enum([
  "north-america",
  "europe",
  "middle-east",
  "south-asia",
  "east-asia",
  "southeast-asia",
  "oceania",
  "caucasus",
]);
export type Region = z.infer<typeof regionSchema>;

export const stepSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
});
export type Step = z.infer<typeof stepSchema>;

export const factSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});
export type Fact = z.infer<typeof factSchema>;

/** Key into the image registry in src/content/images.ts. */
export const imageKeySchema = z.string().min(1);
