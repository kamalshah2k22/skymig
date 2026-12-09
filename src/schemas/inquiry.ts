import { z } from "zod";

/**
 * Contact form payload. Shared by the client form and the route handler,
 * so both validate against the same rules.
 */
export const inquirySchema = z.object({
  fullName: z
    .string({ error: "Please enter your full name." })
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  email: z.email({ error: "Please enter a valid email address." }).max(200),
  phoneCode: z
    .string({ error: "Use a country code such as +44." })
    .trim()
    .regex(/^\+\d{1,4}$/, "Use a country code such as +44."),
  phone: z
    .string({ error: "Please enter a valid phone number." })
    .trim()
    .regex(/^[\d\s()-]{5,20}$/, "Please enter a valid phone number."),
  residence: z
    .string({ error: "Please tell us where you live." })
    .trim()
    .min(2, "Please tell us where you live.")
    .max(80),
  office: z.string().trim().max(80).optional().or(z.literal("")),
  category: z
    .string({ error: "Please choose a service." })
    .trim()
    .min(1, "Please choose a service."),
  destination: z
    .string({ error: "Please choose a destination." })
    .trim()
    .min(1, "Please choose a destination."),
  message: z
    .string({ error: "Please tell us a little about your plans." })
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(4000),
  consent: z.literal(true, { error: "Please confirm we may use your details to reply." }),
  /** Honeypot. Must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Epoch milliseconds when the form was rendered, for the time-based spam check. */
  startedAt: z.coerce.number().int().positive(),
});
export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;
