import type { InquiryProvider } from "../types";

/** Resend REST API. No SDK needed. */
export function resendProvider(config: {
  apiKey: string;
  from: string;
  to: string;
}): InquiryProvider {
  return {
    async send(message, rendered) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: config.from,
          to: [config.to],
          reply_to: message.email,
          subject: rendered.subject,
          text: rendered.text,
          html: rendered.html,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded with ${res.status}`);
    },
  };
}
