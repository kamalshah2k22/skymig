import { placeholder } from "@/schemas/common";

/**
 * Copy for the Services index, the category template and the country offering
 * template. Tokens in {braces} are filled from data at render time.
 */
export const servicesCopy = {
  index: {
    meta: {
      title: "Services",
      description:
        "Visit visas, group tours, immigration and study visas. Explore each SKYMIG service and the destinations it covers.",
    },
    hero: {
      eyebrow: "Services",
      title: "Choose the service.\nThen the *destination*.",
      /** {categories} and {offerings} are derived counts. */
      body: "{categories} services covering {offerings} destination routes. Each one follows the same method: assess honestly, plan in writing, prepare carefully and stay with you to the end.",
    },
    categoriesTitle: "Our services",
    categoryCta: "Explore {name}",
    finder: {
      eyebrow: "Find your destination",
      title: "Every route we *advise* on.",
      body: "Filter by service or search by country.",
      searchLabel: "Search by country",
      searchPlaceholder: "Type a country, for example Canada",
      allServices: "All services",
      filterLabel: "Filter by service",
      resultsLabel: "{count} routes",
      resultLabelSingular: "1 route",
      empty:
        "No routes match your search. Try another country, or contact us to ask about a destination not listed.",
      columns: { destination: "Destination", service: "Service" },
    },
    connections: {
      eyebrow: "How services connect",
      title: "Plans change.\nYour adviser *stays*.",
      body: "Clients often move from one service to another as their plans develop. Because the same team advises on each, nothing is lost between stages.",
    },
    faq: {
      eyebrow: "Questions",
      title: "Before you *choose*.",
    },
    cta: {
      eyebrow: "Not sure where to start",
      title: "Tell us your plans. We will suggest the *route*.",
      body: "Describe what you want to do and when. An adviser will recommend the service and destination route that fits, and explain why.",
    },
    placeholderMeta: placeholder("Owner to approve Services index copy."),
  },
  category: {
    overviewEyebrow: "Overview",
    destinationsEyebrow: "Destinations",
    destinationsTitle: "Where we can *help*.",
    processEyebrow: "How it works",
    processTitle: "How {name} works *with* SKYMIG.",
    audienceEyebrow: "Who it is for",
    audienceTitle: "Built for these *clients*.",
    expectEyebrow: "What to expect",
    expectTitle: "What you can *count* on.",
    regulatoryEyebrow: "Please note",
    officesEyebrow: "Where to find us",
    officesTitle: "Offices that handle {name}.",
    faqEyebrow: "Questions",
    faqTitle: "About {name}.",
    otherEyebrow: "Other services",
    otherTitle: "Explore *more*.",
    ctaTitle: "Talk to us about *{name}*.",
    whatsappMessage: "Hello SKYMIG, I would like to ask about {name}.",
    ctaBody:
      "Book a consultation and we will review your situation, confirm the right destination route and set out the next steps in writing.",
    breadcrumb: "Services",
  },
  offering: {
    eyebrowSuffix: "",
    factsLabel: "At a glance",
    serviceLabel: "Service",
    typicalLabel: "Typically:",
    breadcrumb: "Services",
    overviewEyebrow: "Overview",
    eligibilityEyebrow: "Who can apply",
    eligibilityTitle: "Who this route *suits*.",
    eligibilityNote:
      "Requirements vary by applicant and change over time. Your eligibility is confirmed during consultation.",
    processEyebrow: "Process",
    processTitle: "Step by *step*.",
    documentsEyebrow: "Documents",
    documentsTitle: "What you are likely to *need*.",
    documentsNote:
      "This is a general list. Your own checklist depends on your circumstances and is confirmed during consultation.",
    stagesEyebrow: "Typical stages",
    stagesTitle: "What happens, and *when*.",
    stagesNote:
      "Timings are indications only. Processing is controlled by the authority and we cannot guarantee any timeframe.",
    itineraryEyebrow: "Itinerary",
    itineraryTitle: "Day by *day*.",
    inclusionsTitle: "Included",
    exclusionsTitle: "Not included",
    groupTitle: "Group size",
    seasonsTitle: "When to go",
    travelDocsTitle: "Travel documents",
    tourNote:
      "Itinerary, inclusions and dates are confirmed in writing before you book and may change for reasons outside our control.",
    destinationFactsTitle: "About {destination}",
    siblingsEyebrow: "Also for {destination}",
    siblingsTitle: "Other services for *{destination}*.",
    officesEyebrow: "Offices",
    officesTitle: "Offices that handle {category}.",
    faqEyebrow: "Questions",
    faqTitle: "About this *route*.",
    ctaTitle: "Ask about *{title}*.",
    whatsappMessage: "Hello SKYMIG, I would like to ask about {title}.",
    ctaBody:
      "Send us a few details and an adviser will reply with the next steps. The enquiry form will open with this service already selected.",
    ctaPrimary: "Start an enquiry",
  },
};
