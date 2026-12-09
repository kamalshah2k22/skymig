import type { InquiryProvider } from "../types";

/** SMTP fallback through nodemailer, loaded only when this provider is used. */
export function smtpProvider(config: {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
  from: string;
  to: string;
}): InquiryProvider {
  return {
    async send(message, rendered) {
      const nodemailer = await import("nodemailer");
      const transport = nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        auth: config.user ? { user: config.user, pass: config.pass } : undefined,
      });
      await transport.sendMail({
        from: config.from,
        to: config.to,
        replyTo: message.email,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
      });
    },
  };
}
