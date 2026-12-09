import { z } from "zod";
import { iso2Schema, metaSchema, regionSchema, slugSchema } from "./common";

export const officeRoleSchema = z.enum(["head", "regional", "branch"]);
export type OfficeRole = z.infer<typeof officeRoleSchema>;

const phoneSchema = z.object({
  label: z.string().min(1),
  /** Display format. */
  display: z.string().min(1),
  /** E.164 digits for tel: links, e.g. +440000000000. */
  e164: z.string().regex(/^\+\d{6,15}$/),
});

export const officeSchema = z.object({
  slug: slugSchema,
  city: z.string().min(1),
  country: z.object({ name: z.string().min(1), iso2: iso2Schema }),
  region: regionSchema,
  role: officeRoleSchema,
  address: z.array(z.string().min(1)).min(1),
  phones: z.array(phoneSchema).min(1),
  email: z.email(),
  whatsapp: phoneSchema.optional(),
  hours: z.array(z.object({ days: z.string().min(1), time: z.string().min(1) })).min(1),
  /** Only real coordinates. Maps render only when present and the record is not placeholder. */
  geo: z.object({ lat: z.number(), lng: z.number() }).optional(),
  mapUrl: z.url().optional(),
  /** Approximate city position for the stylised world visual only. Never used for maps or structured data. */
  marker: z.object({ lat: z.number(), lng: z.number() }),
  /** Category slugs handled at this office. */
  categories: z.array(slugSchema).min(1),
  intro: z.string().min(1),
  teamContact: z.object({ name: z.string().min(1), role: z.string().min(1) }),
  meta: metaSchema,
});
export type Office = z.infer<typeof officeSchema>;
export type Phone = z.infer<typeof phoneSchema>;
