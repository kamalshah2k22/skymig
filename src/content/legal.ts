import { placeholder } from "@/schemas/common";

/**
 * Privacy and Terms. PLACEHOLDER TEXT: drafted as a structure only and must be
 * replaced or approved by a qualified lawyer for each jurisdiction SKYMIG
 * operates in before launch. {tokens} are filled from site config.
 */
export type LegalDoc = {
  slug: "privacy" | "terms";
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: Array<{ id: string; title: string; paragraphs: string[] }>;
  meta: ReturnType<typeof placeholder>;
};

const meta = placeholder(
  "Requires legal review. Placeholder legal text; replace with lawyer-approved wording and set the real last-updated date.",
  ["updated", "sections"],
);

export const legalReviewNotice =
  "This page contains placeholder text and requires legal review before the website launches. It is not a final policy.";

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy notice",
  description:
    "How SKYMIG collects, uses and protects personal information shared through this website and during consultations.",
  updated: "Date to be confirmed",
  intro:
    "This notice explains what personal information {legalName} collects when you use this website or contact us, why we collect it, and the choices you have.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      paragraphs: [
        "When you send an enquiry we collect the details you enter: your name, email address, phone number, country of residence, preferred office, the service and destination you are interested in, and your message.",
        "During a consultation we may ask for further information, including identity, travel, education, employment and financial documents, where these are needed to advise on your application.",
        "Our website may collect limited technical information, such as browser type and pages visited, to keep the site secure and working well.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      paragraphs: [
        "We use your information to respond to your enquiry, provide our advisory services, prepare applications at your request, and keep records required by law.",
        "We do not sell your personal information. We do not use it for marketing unless you have agreed to this.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      paragraphs: [
        "With your instruction, we share information with the authorities, institutions and service providers involved in your application or trip.",
        "We use trusted providers for email, hosting and similar services. They process information only on our instructions.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      paragraphs: [
        "We keep personal information only for as long as needed for the purposes above, or as required by law. Retention periods are to be confirmed.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to how it is used. To make a request, email {email}.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["Questions about this notice can be sent to {email}."],
    },
  ],
  meta,
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of use",
  description: "The terms that apply to your use of the SKYMIG website.",
  updated: "Date to be confirmed",
  intro:
    "These terms apply to your use of this website, operated by {legalName}. By using the website you agree to them.",
  sections: [
    {
      id: "about-us",
      title: "About us",
      paragraphs: [
        "SKYMIG is a private consultancy. We are not a government agency and are not affiliated with any embassy, consulate or immigration authority.",
      ],
    },
    {
      id: "information",
      title: "Information on this website",
      paragraphs: [
        "Content on this website is general guidance only. It is not legal advice and may not reflect the latest requirements. Your specific requirements are confirmed during consultation.",
        "Visa, immigration and admission decisions are made solely by the relevant authorities and institutions. We cannot guarantee any outcome or processing time.",
      ],
    },
    {
      id: "services",
      title: "Our services",
      paragraphs: [
        "Advisory services are provided under a separate written agreement, which sets out the scope, fees and terms for your case.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      paragraphs: [
        "Do not misuse this website, attempt to gain unauthorised access to it, or submit false or misleading information through it.",
      ],
    },
    {
      id: "liability",
      title: "Liability",
      paragraphs: [
        "To the extent permitted by law, we are not liable for loss arising from reliance on general information on this website. Wording to be confirmed.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      paragraphs: ["The governing law and jurisdiction for these terms are to be confirmed."],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["Questions about these terms can be sent to {email}."],
    },
  ],
  meta,
};
