import { z } from "zod";
import { metaSchema } from "./common";
import { officeSchema } from "./office";

const contactPoint = officeSchema.shape.phones.element;

export const socialSchema = z.object({
  network: z.enum(["linkedin", "instagram", "facebook", "youtube", "x"]),
  url: z.url(),
  meta: metaSchema,
});

export const siteSchema = z.object({
  name: z.string().min(1),
  legalName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  foundedYear: z.number().int().min(1900),
  contact: z.object({
    phone: contactPoint,
    whatsapp: contactPoint.optional(),
    email: z.email(),
    hours: z.string().min(1),
  }),
  socials: z.array(socialSchema),
  /** Regulatory registrations. Each renders only when meta.placeholder is false. */
  registrations: z.array(
    z.object({
      body: z.string().min(1),
      number: z.string().min(1),
      jurisdiction: z.string().min(1),
      meta: metaSchema,
    }),
  ),
  disclaimer: z.object({
    title: z.string().min(1),
    body: z.array(z.string().min(1)),
    meta: metaSchema,
  }),
  meta: metaSchema,
});
export type SiteConfig = z.infer<typeof siteSchema>;
export type Social = z.infer<typeof socialSchema>;
