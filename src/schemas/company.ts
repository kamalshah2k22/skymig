import { z } from "zod";
import { metaSchema, slugSchema } from "./common";

export const personSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  role: z.string().min(1),
  bio: z.string().min(1),
  /** Leadership teaser on Home shows people with featured: true. */
  featured: z.boolean(),
  meta: metaSchema,
});
export type Person = z.infer<typeof personSchema>;

export const milestoneSchema = z.object({
  year: z.number().int().min(1900).max(2100),
  title: z.string().min(1),
  body: z.string().min(1),
  meta: metaSchema,
});
export type Milestone = z.infer<typeof milestoneSchema>;

export const valueSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  meta: metaSchema,
});
export type Value = z.infer<typeof valueSchema>;

export const partnerSchema = z.object({
  name: z.string().min(1),
  kind: z.enum(["partner", "recognition"]),
  description: z.string().min(1),
  url: z.url().optional(),
  meta: metaSchema,
});
export type Partner = z.infer<typeof partnerSchema>;

/**
 * FAQ scopes decide where a question appears:
 * "home", "services", "about", "contact", "offices",
 * "category:<slug>", "offering:<category>/<destination>".
 */
export const faqScopeSchema = z
  .string()
  .regex(
    /^(home|services|about|contact|offices|category:[a-z0-9-]+|offering:[a-z0-9-]+\/[a-z0-9-]+)$/,
  );
export type FaqScope = z.infer<typeof faqScopeSchema>;

export const faqSchema = z.object({
  id: slugSchema,
  question: z.string().min(1),
  answer: z.string().min(1),
  scopes: z.array(faqScopeSchema).min(1),
  meta: metaSchema,
});
export type Faq = z.infer<typeof faqSchema>;

/** A hand-entered metric. Counts that can be derived from data never live here. */
export const manualStatSchema = z.object({
  key: slugSchema,
  value: z.number().nonnegative(),
  suffix: z.string().optional(),
  label: z.string().min(1),
  meta: metaSchema,
});
export type ManualStat = z.infer<typeof manualStatSchema>;
