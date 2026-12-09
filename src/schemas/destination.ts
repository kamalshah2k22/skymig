import { z } from "zod";
import {
  factSchema,
  imageKeySchema,
  iso2Schema,
  metaSchema,
  regionSchema,
  slugSchema,
} from "./common";

/** How a destination's flag renders: a national flag, or a neutral mark for a multi-country area. */
export const flagSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("country"), iso2: iso2Schema }),
  z.object({ type: z.literal("area"), label: z.string().min(1).max(3) }),
]);
export type Flag = z.infer<typeof flagSchema>;

/**
 * A destination is shared by every offering that references it,
 * so names, imagery and facts live in exactly one place.
 */
export const destinationSchema = z.object({
  slug: slugSchema,
  name: z.string().min(1),
  /** Name used in running text when it differs, e.g. "the UK". */
  inlineName: z.string().min(1),
  flag: flagSchema,
  region: regionSchema,
  summary: z.string().min(1),
  image: z.object({ hero: imageKeySchema, card: imageKeySchema }),
  facts: z.array(factSchema),
  /** Optional explanatory note, e.g. what the Schengen area is. */
  note: z
    .object({
      title: z.string().min(1),
      paragraphs: z.array(z.string().min(1)).min(1),
      meta: metaSchema,
    })
    .optional(),
  meta: metaSchema,
});
export type Destination = z.infer<typeof destinationSchema>;
