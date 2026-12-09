import { placeholder } from "@/schemas/common";

/** About page copy. {tokens} are filled from data so figures never drift. */
export const aboutCopy = {
  meta: {
    title: "About",
    description:
      "Who SKYMIG is, how we work, the values behind our advice, our milestones and the people who lead the company.",
  },
  hero: {
    eyebrow: "About SKYMIG",
    title: "Careful advice for\nlife *across borders*.",
    body: "Since {founded}, SKYMIG has helped people visit, study, settle and travel abroad. Today we work from {offices} offices in {countries} countries.",
  },
  navLabel: "On this page",
  story: {
    eyebrow: "Our story",
    title: "Started with one office and *one rule*.",
    paragraphs: [
      "SKYMIG opened in Dubai in {founded} with a small team and a simple rule: tell every client the truth about their file before they spend money on an application.",
      "That rule still shapes how we work. We read the requirements closely, check every document against the others, and explain what a decision depends on. We never promise outcomes that only an embassy or immigration authority can decide.",
      "As clients moved, studied and travelled further, we opened offices closer to them. Each one follows the same process and the same standard of preparation.",
    ],
    meta: placeholder("Owner to confirm the company story, founding details and wording.", [
      "paragraphs",
    ]),
  },
  mission: {
    eyebrow: "Mission and vision",
    title: "What we work *towards*.",
    items: [
      {
        label: "Mission",
        body: "To give every client clear, honest advice and a carefully prepared application, so their decision rests on the strength of their case.",
      },
      {
        label: "Vision",
        body: "To be the consultancy people trust first when they plan to visit, study, settle or travel abroad.",
      },
    ],
    meta: placeholder("Owner to confirm mission and vision statements."),
  },
  values: {
    eyebrow: "Values",
    title: "How we work with *clients*.",
    body: "Four principles every adviser follows, in every office.",
  },
  whatWeDo: {
    eyebrow: "What we do",
    title: "What we do, *in brief*.",
    body: "Each service follows the same discipline: an honest assessment first, then careful preparation.",
    link: "See all services",
  },
  journey: {
    eyebrow: "Our journey",
    title: "Milestones *so far*.",
  },
  stats: {
    label: "SKYMIG in figures",
  },
  leadership: {
    eyebrow: "Leadership",
    title: "The people who *lead* SKYMIG.",
    body: "Our leadership team sets the standards every office works to.",
  },
  partners: {
    eyebrow: "Partners and recognition",
    title: "Who we *work with*.",
  },
  faq: {
    eyebrow: "Questions",
    title: "About the *company*.",
  },
  cta: {
    eyebrow: "Speak to an adviser",
    title: "Ready when *you* are.",
    body: "Tell us where you want to go. We will tell you honestly what it takes.",
  },
};
