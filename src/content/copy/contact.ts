import { placeholder } from "@/schemas/common";

/** Contact page and enquiry form copy. */
export const contactCopy = {
  meta: {
    title: "Contact",
    description:
      "Send SKYMIG an enquiry about visit visas, group tours, immigration or study visas. An adviser will reply with clear next steps.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Tell us about your *plans*.",
    body: "Send a few details and an adviser will reply with the next steps. There is no charge for a first conversation.",
  },
  form: {
    title: "Send an enquiry",
    intro: "Fields marked with an asterisk are required.",
    fullName: "Full name",
    email: "Email address",
    phoneCode: "Country code",
    phone: "Phone number",
    phoneHint: "Include the country code, for example +44.",
    residence: "Country of residence",
    office: "Preferred office",
    officeAny: "Any office",
    category: "Service",
    categoryPlaceholder: "Choose a service",
    destination: "Destination",
    destinationPlaceholder: "Choose a destination",
    destinationDisabled: "Choose a service first",
    message: "Your message",
    messageHint:
      "Tell us where you want to go, when, and anything about your situation we should know.",
    consent:
      "I agree that SKYMIG may use these details to reply to my enquiry, as described in the privacy notice.",
    privacyLink: "Read the privacy notice",
    submit: "Send enquiry",
    submitting: "Sending",
    errorSummary: "Please check the following:",
    success: {
      title: "Thank you. Your enquiry has been sent.",
      body: "An adviser will reply by email, usually within one working day. If your travel date is close, you can also reach us by phone or WhatsApp.",
      again: "Send another enquiry",
    },
    failure:
      "We could not send your enquiry just now. Please try again, or contact us by phone or WhatsApp.",
    notConfigured:
      "Online enquiries are not connected yet, so this message was not sent. Please contact us by phone, email or WhatsApp.",
    notConfiguredDev:
      "Email delivery is not configured (set EMAIL_PROVIDER and its keys in .env.local). Nothing was sent.",
    spam: "Your enquiry could not be sent. Please try again in a moment.",
  },
  aside: {
    contactTitle: "Speak to us directly",
    phone: "Phone",
    email: "Email",
    hours: "Hours",
    whatsapp: "Message on WhatsApp",
    officesTitle: "Our offices",
    faqTitle: "Before you write",
  },
  placeholderMeta: placeholder("Owner to approve contact copy and reply-time statement."),
};
