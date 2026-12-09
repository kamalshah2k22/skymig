import { placeholder } from "@/schemas/common";
import type { Category } from "@/schemas/service";

/**
 * The four service categories. Names, slugs and order are owner-confirmed.
 * Descriptive copy is placeholder until the owner approves it.
 */
const copyMeta = placeholder("Owner to approve category copy, process and audience.", [
  "promise",
  "overview",
  "process",
  "audience",
  "expectations",
]);

export const categories: Category[] = [
  {
    slug: "visit-visa",
    order: 1,
    name: "Visit Visa",
    fullName: "Visit Visa Services",
    descriptor: "Tourism, family visits and short business trips",
    promise: "A complete, consistent application for every short trip abroad.",
    overview: [
      "A visit visa decision rests on a simple question: does the evidence show a genuine, temporary trip? We help you answer it clearly, with documents that agree with each other and a travel history that is explained rather than left to interpretation.",
      "We prepare applications for each destination below, including the Schengen area. Each one follows that country's own forms, fees and appointment process, which we walk you through step by step.",
    ],
    image: "cat-visit-visa",
    process: [
      {
        title: "Assess",
        body: "We review your purpose of travel, ties to home and travel history, and tell you plainly where the application is strong and where it needs support.",
      },
      {
        title: "Plan",
        body: "You receive a document list written for your circumstances, with notes on what each item must show.",
      },
      {
        title: "Apply",
        body: "We complete the forms, check every document against them and guide you through fees, biometrics and appointments.",
      },
      {
        title: "Support",
        body: "We stay with you until a decision is issued and advise on next steps, whatever the outcome.",
      },
    ],
    audience: [
      { title: "Holiday travellers", body: "First trips and repeat visits, alone or with family." },
      {
        title: "Family visitors",
        body: "Visiting relatives for occasions, births or long-planned reunions.",
      },
      {
        title: "Business travellers",
        body: "Meetings, conferences and short trade visits that do not involve paid work.",
      },
    ],
    expectations: [
      "An honest view of your application before you pay any government fee.",
      "One adviser who knows your file from first call to decision.",
      "Clear explanations of what the embassy or authority decides, and what it does not disclose.",
    ],
    connectsTo: [
      { category: "study-visa", reason: "A campus visit often comes before a study application." },
      { category: "immigration", reason: "Many long-term moves begin with a first visit." },
    ],
    meta: copyMeta,
  },
  {
    slug: "group-tours",
    order: 2,
    name: "Group Tours",
    fullName: "Group Tour Services",
    descriptor: "Escorted trips with visas, flights and hotels arranged",
    promise: "Well-paced group travel with the paperwork handled for you.",
    overview: [
      "Our group tours are built for travellers who want to see a country properly without managing every booking themselves. Each itinerary balances well-known sights with unhurried time, and a tour lead travels with the group.",
      "Where a visa or entry approval is needed, we prepare it alongside the travel arrangements, so the documents and the itinerary always match.",
    ],
    image: "cat-group-tours",
    process: [
      {
        title: "Choose",
        body: "Pick a departure and tell us who is travelling. We confirm availability and the entry requirements for each passport.",
      },
      {
        title: "Prepare",
        body: "We collect travel documents, arrange any visa or entry approval and confirm flights and rooms.",
      },
      {
        title: "Travel",
        body: "A tour lead meets the group and stays with it, handling transfers, timings and local questions.",
      },
      {
        title: "Return",
        body: "We gather your feedback after every departure and use it to adjust the next one.",
      },
    ],
    audience: [
      {
        title: "Families",
        body: "Room arrangements and pacing that suit children and older relatives.",
      },
      {
        title: "Friends and colleagues",
        body: "Private departures for groups that want to travel together.",
      },
      {
        title: "First-time travellers",
        body: "Support at every step for those leaving home for the first time.",
      },
    ],
    expectations: [
      "A written itinerary with inclusions and exclusions stated clearly before you pay.",
      "Small, manageable group sizes.",
      "A named contact before departure and a tour lead during the trip.",
    ],
    connectsTo: [
      {
        category: "visit-visa",
        reason: "Travellers often move on to independent trips with our visit visa service.",
      },
    ],
    meta: copyMeta,
  },
  {
    slug: "immigration",
    order: 3,
    name: "Immigration",
    fullName: "Immigration Services",
    descriptor: "Permanent residence and long-term pathways",
    promise: "A considered plan for moving your life to another country.",
    overview: [
      "Immigration is a long process with many decision points. We start by mapping the realistic pathways for your profile, then help you prepare each stage with the evidence it requires.",
      "We currently advise on immigration to Canada and the United States. Where a matter requires a licensed representative in that country, we say so and work alongside one.",
    ],
    image: "cat-immigration",
    process: [
      {
        title: "Assess",
        body: "A detailed review of your education, work history, language results, family situation and funds.",
      },
      {
        title: "Plan",
        body: "A written pathway plan comparing the routes open to you, with the steps, evidence and costs of each.",
      },
      {
        title: "Execute",
        body: "We prepare each submission in sequence, keep your documents current and track every deadline.",
      },
      {
        title: "Support",
        body: "Guidance after approval, from landing preparation to the first practical steps in your new country.",
      },
    ],
    audience: [
      {
        title: "Skilled professionals",
        body: "Workers whose experience and qualifications fit economic pathways.",
      },
      {
        title: "Families",
        body: "Households planning a move together, including sponsorship routes where available.",
      },
    ],
    expectations: [
      "A realistic assessment, including when a pathway is unlikely to suit you.",
      "Written plans and checklists you keep at every stage.",
      "Clear separation between our advice and decisions made only by the authorities.",
    ],
    connectsTo: [
      { category: "study-visa", reason: "Study can be one route towards long-term residence." },
    ],
    meta: copyMeta,
  },
  {
    slug: "study-visa",
    order: 4,
    name: "Study Visa",
    fullName: "Study Visa Services",
    descriptor: "University admission and student visa guidance",
    promise: "From course choice to student visa, one prepared path.",
    overview: [
      "Studying abroad involves two applications that must agree with each other: the one to the university and the one for the visa. We help you choose courses that fit your record and goals, then prepare a visa application consistent with your offer.",
      "We currently advise students applying to the United Kingdom and the United States.",
    ],
    image: "cat-study-visa",
    process: [
      { title: "Assess", body: "We review your academic record, test scores, budget and goals." },
      {
        title: "Plan",
        body: "A shortlist of suitable courses and institutions, with deadlines and entry requirements.",
      },
      {
        title: "Apply",
        body: "Support with admission applications, then the student visa once you hold an offer.",
      },
      {
        title: "Support",
        body: "Pre-departure guidance on accommodation, arrival and your conditions as a student.",
      },
    ],
    audience: [
      {
        title: "Undergraduate applicants",
        body: "Students finishing school and planning a first degree abroad.",
      },
      {
        title: "Postgraduate applicants",
        body: "Graduates pursuing a master's or doctoral programme.",
      },
    ],
    expectations: [
      "Course advice based on your record, not on any institution's commission.",
      "A clear view of the funds and documents the visa will require.",
      "Support for parents and sponsors as well as the student.",
    ],
    connectsTo: [
      { category: "visit-visa", reason: "Family members can visit during your studies." },
      { category: "immigration", reason: "Some graduates later explore longer-term options." },
    ],
    meta: copyMeta,
  },
];
