import { placeholder } from "@/schemas/common";

/**
 * Home page copy. Headlines use *word* for the one emphasised word and \n for a
 * deliberate line break. Figures are never written here: they come from src/lib/stats.ts.
 */
export const homeCopy = {
  meta: {
    title: undefined,
    description:
      "SKYMIG advises on visit visas, group tours, immigration and study visas, with offices in several countries and one adviser for every case.",
  },
  hero: {
    eyebrow: "Visa, travel and immigration consultancy",
    title: "Go abroad\nwith a plan that *holds*.",
    /** {offices} and {countries} are replaced with derived counts. */
    body: "Visit visas, group tours, immigration and study abroad, prepared by advisers who check every detail. {offices} offices in {countries} countries, one standard of work.",
    primary: { label: "Explore Services", href: "/services" },
    secondary: { label: "Contact Us", href: "/contact" },
    pickerLabel: "Find an office",
    meta: placeholder("Owner to approve hero headline and supporting line."),
  },
  intro: {
    eyebrow: "Who we are",
    title: "One consultancy for\nevery reason to *travel*.",
    body: [
      "SKYMIG helps people visit, study, tour and settle abroad. The reasons differ, but the work underneath is the same: understand the client, read the rules carefully and present a case that is complete and consistent.",
      "That shared discipline runs through every one of our services, and it is why clients often come back to us when their plans change.",
    ],
    pillars: [
      {
        title: "One adviser, start to finish",
        body: "Your case stays with a named adviser who knows it in detail, from the first call to the final decision.",
      },
      {
        title: "Every document checked",
        body: "Forms, letters and evidence are read against each other before anything is submitted.",
      },
      {
        title: "Straight answers",
        body: "If a route is unlikely to suit you, we say so at the start rather than after you have paid a fee.",
      },
    ],
    meta: placeholder("Owner to approve intro copy and pillars."),
  },
  services: {
    eyebrow: "Services",
    title: "Every service.\nOne *standard*.",
    body: "Choose a service to see how it works, or go straight to your destination.",
    link: "All services",
  },
  destinations: {
    eyebrow: "Destinations",
    title: "Where our clients are *going*.",
    body: "Every destination we advise on, with the services available for each.",
    servicesLabel: "Services",
    scrollHint: "Scroll for more destinations",
  },
  stats: {
    eyebrow: "By the numbers",
    title: "A growing group with a *steady* approach.",
  },
  process: {
    eyebrow: "How we work",
    title: "Four steps,\nthe same for *every* client.",
    steps: [
      {
        title: "Assess",
        body: "We learn your plans and circumstances and tell you honestly which routes are realistic.",
      },
      {
        title: "Plan",
        body: "You receive a written plan with the documents, costs and timings that apply to you.",
      },
      {
        title: "Apply or execute",
        body: "We prepare and check every form and document, then guide you through submission or travel.",
      },
      {
        title: "Support",
        body: "We stay with you until a decision is made or the trip is complete, and advise on what comes next.",
      },
    ],
    meta: placeholder("Owner to approve process copy."),
  },
  why: {
    eyebrow: "Why SKYMIG",
    title: "What clients rely on us *for*.",
    items: [
      {
        title: "Rules read closely",
        body: "Requirements change. Our advisers work from current official guidance and confirm details for each case.",
      },
      {
        title: "Consistency across documents",
        body: "Most problems in an application come from small contradictions. We look for them before an officer does.",
      },
      {
        title: "Several services under one roof",
        body: "A visit can lead to study, and study to residence. One team can advise on each stage.",
      },
      {
        title: "Clear fees",
        body: "Our service fee is agreed in writing and kept separate from government fees, which are paid to the authority.",
      },
      {
        title: "Offices you can visit",
        body: "Meet an adviser in person at any of our offices, or work with us entirely by phone and video.",
      },
    ],
    meta: placeholder("Owner to approve capability statements."),
  },
  presence: {
    eyebrow: "Global presence",
    title: "Advice close to *where* you live.",
    /** {offices}, {countries} and {regions} are replaced with derived counts. */
    body: "{offices} offices in {countries} countries across {regions} regions. Every office can take your enquiry and connect you with the right adviser.",
    allLabel: "All",
    link: "View all offices",
  },
  leadership: {
    eyebrow: "Leadership",
    title: "The people *responsible* for your case.",
    body: "Our leadership team sets the standards every adviser works to.",
    link: "Meet the leadership team",
  },
  faq: {
    eyebrow: "Questions",
    title: "Asked before *every* first meeting.",
    body: "If your question is not here, ask us directly. We reply to every enquiry.",
    link: "Contact an adviser",
  },
  cta: {
    eyebrow: "Next step",
    title: "Tell us where you want to *go*.",
    body: "A first conversation costs you nothing and commits you to nothing. You will leave it knowing your options.",
  },
};
