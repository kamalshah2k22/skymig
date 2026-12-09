import type { Inquiry } from "@/schemas/inquiry";

/** A validated enquiry with human-readable labels resolved from content. */
export type InquiryMessage = Inquiry & {
  categoryName: string;
  destinationName: string;
  officeName?: string;
  receivedAt: string;
};

export type SendResult = { status: "sent" } | { status: "not-configured" };

export interface InquiryProvider {
  send(
    message: InquiryMessage,
    rendered: { subject: string; text: string; html: string },
  ): Promise<void>;
}
