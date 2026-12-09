import { env } from "@/lib/env";
import { renderInquiry } from "./render";
import { resendProvider } from "./providers/resend";
import { smtpProvider } from "./providers/smtp";
import type { InquiryMessage, InquiryProvider, SendResult } from "./types";

export type { InquiryMessage, SendResult } from "./types";

/**
 * The single delivery boundary for website enquiries. Today it sends email
 * through Resend or SMTP, chosen by EMAIL_PROVIDER. To deliver to a CRM,
 * GoHighLevel webhook or backend API instead, change this module only.
 * Returns "not-configured" rather than pretending a message was sent.
 */
export async function sendInquiry(message: InquiryMessage): Promise<SendResult> {
  const provider = resolveProvider();
  if (!provider) return { status: "not-configured" };
  await provider.send(message, renderInquiry(message));
  return { status: "sent" };
}

function resolveProvider(): InquiryProvider | null {
  const to = env.INQUIRY_TO_EMAIL;
  const from = env.INQUIRY_FROM_EMAIL;
  if (!to || !from) return null;
  if (env.EMAIL_PROVIDER === "resend" && env.RESEND_API_KEY) {
    return resendProvider({ apiKey: env.RESEND_API_KEY, from, to });
  }
  if (env.EMAIL_PROVIDER === "smtp" && env.SMTP_HOST) {
    return smtpProvider({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT ?? 587,
      secure: env.SMTP_SECURE,
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
      from,
      to,
    });
  }
  return null;
}
