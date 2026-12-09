import { z } from "zod";

/**
 * A registered image slot. When `source` is absent the slot is still pending:
 * the site renders a neutral labelled frame and `check:placeholders` lists it.
 * Every sourced file must also be recorded in public/images/IMAGE_MANIFEST.md.
 */
export const imageSchema = z.object({
  file: z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|avif)$/),
  alt: z.string().min(1),
  /** Brief for sourcing the image while the slot is pending. */
  brief: z.string().min(1),
  /** Focal point for object-position, e.g. "50% 40%". */
  focus: z.string().optional(),
  source: z
    .object({
      url: z.url(),
      author: z.string().min(1),
      licence: z.string().min(1),
    })
    .optional(),
});
export type ImageEntry = z.infer<typeof imageSchema>;
