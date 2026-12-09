import { z } from "zod";
import { factSchema, imageKeySchema, metaSchema, slugSchema, stepSchema } from "./common";

/** One of SKYMIG's service categories (Visit Visa, Group Tours, ...). Structure is owner-confirmed. */
export const categorySchema = z.object({
  slug: slugSchema,
  order: z.number().int().nonnegative(),
  /** Short name for chips, menus and breadcrumbs. */
  name: z.string().min(1),
  /** Full name, e.g. "Visit Visa Services". */
  fullName: z.string().min(1),
  /** One short line for the mega-menu. */
  descriptor: z.string().min(1),
  /** One-line promise for editorial cards. Never an outcome guarantee. */
  promise: z.string().min(1),
  overview: z.array(z.string().min(1)).min(1),
  image: imageKeySchema,
  process: z.array(stepSchema).min(3),
  audience: z.array(z.object({ title: z.string().min(1), body: z.string().min(1) })).min(2),
  expectations: z.array(z.string().min(1)).min(2),
  /** Shown on the Services index "how services connect" section. */
  connectsTo: z.array(z.object({ category: slugSchema, reason: z.string().min(1) })),
  meta: metaSchema,
});
export type Category = z.infer<typeof categorySchema>;

const documentGroupSchema = z.object({
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

const stageSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  /** General indication only, phrased as typical, never a promise. */
  typical: z.string().min(1),
});

const offeringBase = z.object({
  category: slugSchema,
  destination: slugSchema,
  summary: z.string().min(1),
  overview: z.array(z.string().min(1)).min(1),
  highlights: z.array(factSchema).min(2).max(4),
  meta: metaSchema,
});

export const visaOfferingSchema = offeringBase.extend({
  kind: z.literal("visa"),
  eligibility: z.array(z.string().min(1)).min(2),
  process: z.array(stepSchema).min(3),
  documents: z.array(documentGroupSchema).min(1),
  stages: z.array(stageSchema).min(2),
});

export const tourOfferingSchema = offeringBase.extend({
  kind: z.literal("tour"),
  duration: z.string().min(1),
  itinerary: z
    .array(z.object({ day: z.string().min(1), title: z.string().min(1), body: z.string().min(1) }))
    .min(3),
  inclusions: z.array(z.string().min(1)).min(2),
  exclusions: z.array(z.string().min(1)).min(2),
  groupSize: z.string().min(1),
  seasons: z.array(z.object({ label: z.string().min(1), body: z.string().min(1) })).min(1),
  travelDocuments: z.array(z.string().min(1)).min(1),
});

/** A country offering within a category. The URL is /services/[category]/[destination]. */
export const offeringSchema = z.discriminatedUnion("kind", [
  visaOfferingSchema,
  tourOfferingSchema,
]);
export type Offering = z.infer<typeof offeringSchema>;
export type VisaOffering = z.infer<typeof visaOfferingSchema>;
export type TourOffering = z.infer<typeof tourOfferingSchema>;
