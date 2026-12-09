import { placeholder } from "@/schemas/common";
import type { Faq } from "@/schemas/company";
import { destinations } from "./destinations";
import { offerings } from "./offerings";

/**
 * FAQs. Each question declares the scopes it appears in. Answers are
 * placeholder copy until approved; none may promise outcomes or timings.
 */
const f = placeholder(
  "Owner to approve question and answer. Requires legal review where it touches eligibility.",
);

const general: Faq[] = [
  {
    id: "guarantee",
    question: "Can you guarantee my visa will be approved?",
    answer:
      "No. Decisions are made only by the relevant government authority, and no honest adviser can promise an outcome. What we can do is make sure your application is complete, consistent and clearly presented.",
    scopes: ["home", "services", "contact"],
    meta: f,
  },
  {
    id: "government",
    question: "Are you connected to any embassy or government?",
    answer:
      "No. SKYMIG is a private consultancy. We are not part of, or affiliated with, any embassy, consulate or immigration authority.",
    scopes: ["home", "about"],
    meta: f,
  },
  {
    id: "first-consultation",
    question: "What happens in the first consultation?",
    answer:
      "We ask about your plans, your circumstances and any earlier applications, then explain the route that fits and what it will involve. You leave with a clear next step, whether or not you go ahead with us.",
    scopes: ["home", "contact"],
    meta: f,
  },
  {
    id: "fees",
    question: "How are your fees structured?",
    answer:
      "Our service fee is agreed in writing before work starts and is separate from government fees, which are paid to the authority. We explain both at the start so there are no surprises.",
    scopes: ["home", "services"],
    meta: f,
  },
  {
    id: "refusal",
    question: "I have been refused before. Can you still help?",
    answer:
      "Often, yes. We start by reading the refusal reasons carefully and checking whether your circumstances have changed. If a new application would not address those reasons, we will tell you.",
    scopes: ["home", "services"],
    meta: f,
  },
  {
    id: "which-office",
    question: "Do I need to visit an office in person?",
    answer:
      "Not usually. Most consultations can be held by phone or video. Some steps, such as biometrics or interviews, take place at official centres rather than our offices.",
    scopes: ["home", "contact", "offices"],
    meta: f,
  },
  {
    id: "documents-safe",
    question: "How do you handle my documents and personal data?",
    answer:
      "We collect only what an application needs, share it only with the authorities or institutions involved, and explain how it is stored before you send anything. Our privacy notice sets out the details.",
    scopes: ["about", "contact"],
    meta: f,
  },
  {
    id: "how-long-established",
    question: "How long has SKYMIG been operating?",
    answer:
      "SKYMIG began in Dubai and has grown to offices in several countries. Our journey section sets out the main milestones.",
    scopes: ["about"],
    meta: f,
  },
  {
    id: "advisers-qualified",
    question: "Who will handle my case?",
    answer:
      "A named adviser who specialises in your service category. Complex matters are reviewed by a senior colleague before submission.",
    scopes: ["about", "services"],
    meta: f,
  },
  {
    id: "response-time",
    question: "How soon will you reply to my enquiry?",
    answer:
      "We aim to reply within one working day. If your travel date is close, mention it in your message so we can prioritise it.",
    scopes: ["contact"],
    meta: f,
  },
  {
    id: "office-categories",
    question: "Does every office handle every service?",
    answer:
      "Not always. Each office page lists the services it handles. Any office can take your enquiry and connect you with the right team.",
    scopes: ["offices"],
    meta: f,
  },
];

const categoryFaqs: Faq[] = [
  {
    id: "visit-multiple",
    question: "Can you help with visas for several countries on one trip?",
    answer:
      "Yes. We plan the order of applications so that passport availability and appointment dates work together.",
    scopes: ["category:visit-visa"],
    meta: f,
  },
  {
    id: "visit-family",
    question: "Can family members apply together?",
    answer:
      "Yes. We prepare linked applications so that family members' documents are consistent with each other.",
    scopes: ["category:visit-visa"],
    meta: f,
  },
  {
    id: "visit-when",
    question: "How early should I start?",
    answer:
      "As early as your plans allow. Appointment availability and processing times vary through the year, so we recommend starting well before your intended travel date.",
    scopes: ["category:visit-visa"],
    meta: f,
  },
  {
    id: "tours-private",
    question: "Can you arrange a private departure for our group?",
    answer:
      "Yes. Families, friends and colleagues can request a private departure, subject to availability.",
    scopes: ["category:group-tours"],
    meta: f,
  },
  {
    id: "tours-visa",
    question: "Is the visa included in the tour?",
    answer:
      "Visa or entry preparation is included where the itinerary lists it. Government fees and any approval remain subject to the authority's decision.",
    scopes: ["category:group-tours"],
    meta: f,
  },
  {
    id: "tours-changes",
    question: "What happens if a tour has to change?",
    answer:
      "Our booking terms set out how changes and cancellations are handled. We share them in full before you pay.",
    scopes: ["category:group-tours"],
    meta: f,
  },
  {
    id: "imm-eligible",
    question: "How do I know which immigration route suits me?",
    answer:
      "We begin with a profile assessment and give you a written comparison of the routes that are realistic for you.",
    scopes: ["category:immigration"],
    meta: f,
  },
  {
    id: "imm-family",
    question: "Can my family be included?",
    answer:
      "Many routes allow a spouse or partner and dependent children to be included. We confirm this for your route.",
    scopes: ["category:immigration"],
    meta: f,
  },
  {
    id: "imm-representative",
    question: "Do you work with licensed representatives?",
    answer:
      "Where a matter requires a licensed representative in the destination country, we tell you and work alongside one.",
    scopes: ["category:immigration"],
    meta: f,
  },
  {
    id: "study-choose",
    question: "How do you choose universities for me?",
    answer:
      "We start from your record, budget and goals and recommend courses where your application is credible. Our advice is not tied to any institution.",
    scopes: ["category:study-visa"],
    meta: f,
  },
  {
    id: "study-parents",
    question: "Can parents join the consultation?",
    answer:
      "Yes. Parents and sponsors are welcome, and we explain the funds and documents they may need to provide.",
    scopes: ["category:study-visa"],
    meta: f,
  },
  {
    id: "study-deadlines",
    question: "When should I start planning?",
    answer:
      "Ideally a year before your intended start date, as admission deadlines often fall several months ahead.",
    scopes: ["category:study-visa"],
    meta: f,
  },
];

/** Offering FAQs, generated from each offering's destination and kind. */
const offeringFaqs: Faq[] = offerings.flatMap((o) => {
  const d = destinations.find((x) => x.slug === o.destination);
  const name = d?.inlineName ?? o.destination;
  const scope = `offering:${o.category}/${o.destination}` as const;
  const id = `${o.category}-${o.destination}`;
  if (o.kind === "tour") {
    return [
      {
        id: `${id}-pace`,
        question: `How demanding is the ${d?.name ?? "group"} tour?`,
        answer:
          "The itinerary is planned for travellers of average fitness, with short transfers and free time built in. Tell us about any mobility needs and we will advise honestly.",
        scopes: [scope],
        meta: f,
      },
      {
        id: `${id}-entry`,
        question: `Do I need a visa for ${name}?`,
        answer:
          "It depends on your passport. We confirm the requirement for every traveller when you book and prepare any visa or entry approval that is needed.",
        scopes: [scope],
        meta: f,
      },
      {
        id: `${id}-dates`,
        question: "When are the departures?",
        answer:
          "Departure dates are confirmed seasonally. Send us an enquiry and we will share the current dates and availability.",
        scopes: [scope],
        meta: f,
      },
    ];
  }
  const faqs: Faq[] = [
    {
      id: `${id}-docs`,
      question: "Is the document list on this page final?",
      answer:
        "No. It shows the documents most applicants need. Your own list depends on your circumstances and is confirmed during consultation.",
      scopes: [scope],
      meta: f,
    },
    {
      id: `${id}-time`,
      question: `How long does a decision for ${name} take?`,
      answer:
        "Processing times are set by the authority and change through the year. We share the current published guidance when you apply and plan your timeline around it.",
      scopes: [scope],
      meta: f,
    },
    {
      id: `${id}-refused`,
      question: "What if my application is refused?",
      answer:
        "We review the refusal reasons with you and explain your options, which may include a new application once the reasons have been addressed.",
      scopes: [scope],
      meta: f,
    },
  ];
  if (o.destination === "schengen") {
    faqs.unshift({
      id: `${id}-which`,
      question: "Which country should I apply to?",
      answer:
        "Usually the country where you will spend the most time. If your time is split evenly, it is normally the country you enter first. We confirm this from your itinerary.",
      scopes: [scope],
      meta: f,
    });
  }
  return faqs;
});

export const faqs: Faq[] = [...general, ...categoryFaqs, ...offeringFaqs];
