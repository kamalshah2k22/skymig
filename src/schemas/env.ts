import { z } from "zod";

const bool = z
  .enum(["true", "false", ""])
  .optional()
  .transform((v) => v === "true");

/** Server-side environment. Parsed once in src/lib/env.ts. */
export const serverEnvSchema = z
  .object({
    EMAIL_PROVIDER: z.enum(["resend", "smtp", "none", ""]).optional(),
    RESEND_API_KEY: z.string().optional(),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.coerce.number().int().positive().optional(),
    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),
    SMTP_SECURE: bool,
    INQUIRY_TO_EMAIL: z.email().optional().or(z.literal("")),
    INQUIRY_FROM_EMAIL: z.string().optional(),
    STRICT_PLACEHOLDERS: bool,
  })
  .superRefine((env, ctx) => {
    if (env.EMAIL_PROVIDER === "resend" && !env.RESEND_API_KEY) {
      ctx.addIssue({ code: "custom", message: "EMAIL_PROVIDER=resend requires RESEND_API_KEY" });
    }
    if (env.EMAIL_PROVIDER === "smtp" && !env.SMTP_HOST) {
      ctx.addIssue({ code: "custom", message: "EMAIL_PROVIDER=smtp requires SMTP_HOST" });
    }
  });

/** Public environment, inlined at build time. */
export const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().optional().or(z.literal("")),
  NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS: bool,
  NEXT_PUBLIC_ANALYTICS_PROVIDER: z.enum(["plausible", "ga4", "none", ""]).optional(),
  NEXT_PUBLIC_ANALYTICS_ID: z.string().optional(),
});
