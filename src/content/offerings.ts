import { placeholder } from "@/schemas/common";
import type { Offering, TourOffering, VisaOffering } from "@/schemas/service";

/**
 * The 14 country offerings. Which category offers which destination is
 * owner-confirmed. All descriptive content below is placeholder: process,
 * documents, stages, itineraries and inclusions must be confirmed by the owner
 * and, for visa routes, checked against current official guidance.
 */

const visaMeta = placeholder(
  "Owner and a qualified adviser to confirm route details, documents and stages against current official guidance.",
  ["overview", "highlights", "eligibility", "process", "documents", "stages"],
);
const tourMeta = placeholder(
  "Owner to supply the real itinerary, inclusions, exclusions, group size, seasons and entry requirements.",
  ["duration", "itinerary", "inclusions", "exclusions", "groupSize", "seasons", "travelDocuments"],
);

const identityDocs = {
  title: "Identity and travel",
  items: [
    "Passport valid for the full trip, with blank pages",
    "Previous passports showing earlier travel",
    "Recent photographs to the destination's specification",
  ],
};

const visitProcess = [
  {
    title: "Consultation",
    body: "We discuss your trip, your circumstances and any earlier refusals, and confirm the right visa type.",
  },
  {
    title: "Document plan",
    body: "You receive a checklist tailored to you, with notes on what each document needs to show.",
  },
  {
    title: "Review and forms",
    body: "We review every document, complete the application form and check that the two agree.",
  },
  {
    title: "Submission",
    body: "We guide you through payment, biometrics or interview booking and the submission itself.",
  },
  {
    title: "Decision support",
    body: "We help you track the application and explain the decision and your options when it arrives.",
  },
];

const visitStages = [
  {
    title: "Preparation",
    body: "Gathering and reviewing documents with your adviser.",
    typical: "Usually one to three weeks, depending on how quickly documents are ready",
  },
  {
    title: "Appointment",
    body: "Biometrics, interview or document submission where required.",
    typical: "Depends on appointment availability in your city",
  },
  {
    title: "Decision",
    body: "The authority assesses the application. We cannot influence this stage.",
    typical: "Set by the authority and varies through the year",
  },
];

function visitVisa(
  destination: string,
  data: Pick<VisaOffering, "summary" | "overview" | "highlights"> & {
    eligibility?: string[];
    extraDocuments?: VisaOffering["documents"];
  },
): VisaOffering {
  return {
    kind: "visa",
    category: "visit-visa",
    destination,
    summary: data.summary,
    overview: data.overview,
    highlights: data.highlights,
    eligibility: data.eligibility ?? [
      "You are travelling for tourism, family visits or permitted business activity.",
      "You can show funds to cover the trip without working while there.",
      "You can show reasons to return home, such as work, study, family or property.",
    ],
    process: visitProcess,
    documents: [
      identityDocs,
      {
        title: "Finances and ties",
        items: [
          "Bank statements covering recent months",
          "Employment letter or business registration",
          "Evidence of income such as payslips or tax returns",
        ],
      },
      {
        title: "Trip details",
        items: [
          "Travel plan or itinerary",
          "Accommodation details",
          "Invitation letter where you are visiting family or a business",
        ],
      },
      ...(data.extraDocuments ?? []),
    ],
    stages: visitStages,
    meta: visaMeta,
  };
}

const visitVisas: VisaOffering[] = [
  visitVisa("usa", {
    summary: "B-1/B-2 visitor visa applications, prepared for the interview as well as the form.",
    overview: [
      "Most visitors to the United States apply for a B-1/B-2 visa through the online DS-160 form, followed by an interview at a US embassy or consulate.",
      "The interview is short, so preparation matters. We make sure your form, your documents and your own account of the trip tell the same story.",
    ],
    highlights: [
      { label: "Visa type", value: "B-1/B-2 visitor" },
      { label: "Application", value: "DS-160 online form" },
      { label: "Interview", value: "Usually required" },
    ],
  }),
  visitVisa("uk", {
    summary:
      "Standard Visitor visa applications with documents that answer the caseworker's questions.",
    overview: [
      "The UK Standard Visitor visa covers tourism, family visits and many short business activities. Applications are made online, followed by biometrics at a visa application centre.",
      "UK decisions are made on the papers, without an interview in most cases. Each document needs to explain itself, so we pay close attention to bank statements, sponsorship letters and travel history.",
    ],
    highlights: [
      { label: "Visa type", value: "Standard Visitor" },
      { label: "Length of visit", value: "Usually up to 6 months" },
      { label: "Biometrics", value: "At a visa application centre" },
    ],
  }),
  visitVisa("canada", {
    summary: "Visitor visa applications prepared for an assessment made largely on paper.",
    overview: [
      "Visitors who need a visa for Canada apply online for a temporary resident visa and usually give biometrics at a visa application centre.",
      "Officers weigh your purpose of travel, your finances and your ties to home. We help you present each one clearly, with an explanation letter where your situation needs context.",
    ],
    highlights: [
      { label: "Visa type", value: "Visitor visa (TRV)" },
      { label: "Application", value: "Online" },
      { label: "Biometrics", value: "Usually required" },
    ],
  }),
  visitVisa("schengen", {
    summary: "Short-stay Schengen visas, filed with the right consulate for your itinerary.",
    overview: [
      "A Schengen short-stay visa is issued by one participating country and normally allows travel across the whole area. Choosing the correct consulate is the first decision, and it depends on where you will spend the most time.",
      "Applications are made in person at the consulate or its appointed visa centre. We help you build an itinerary, insurance and booking set that is consistent from the first page to the last.",
    ],
    highlights: [
      { label: "Visa type", value: "Short-stay (type C)" },
      { label: "Length of stay", value: "Up to 90 days in 180" },
      { label: "Insurance", value: "Travel medical cover required" },
    ],
    extraDocuments: [
      {
        title: "Schengen specific",
        items: [
          "Travel medical insurance valid across the Schengen area",
          "Day-by-day itinerary showing the main destination",
          "Return or onward travel reservation",
        ],
      },
    ],
  }),
  visitVisa("australia", {
    summary: "Visitor visa (subclass 600) applications for holidays, family and business visits.",
    overview: [
      "Most visitors to Australia apply online for the Visitor visa, subclass 600, choosing the stream that matches the purpose of the trip.",
      "Australian assessments look closely at whether a visit is genuinely temporary. We help you show your circumstances at home and your plans for the trip with clear, well-organised evidence.",
    ],
    highlights: [
      { label: "Visa type", value: "Visitor (subclass 600)" },
      { label: "Application", value: "Online" },
      { label: "Streams", value: "Tourist, business, family" },
    ],
  }),
  visitVisa("new-zealand", {
    summary: "Visitor visa applications for holidays and family visits to New Zealand.",
    overview: [
      "Visitors who need a visa for New Zealand apply online and upload their evidence directly to the application.",
      "Because every document is read on screen, quality and order matter. We prepare files that are legible, labelled and easy for an officer to follow.",
    ],
    highlights: [
      { label: "Visa type", value: "Visitor visa" },
      { label: "Application", value: "Online" },
      { label: "Documents", value: "Uploaded digitally" },
    ],
  }),
];

const immigrationVisas: VisaOffering[] = [
  {
    kind: "visa",
    category: "immigration",
    destination: "canada",
    summary: "Permanent residence planning across Canada's economic and family pathways.",
    overview: [
      "Canada offers several routes to permanent residence, including Express Entry, the Provincial Nominee Programs and family sponsorship. The right route depends on your age, education, work experience, language results and connections to Canada.",
      "We assess your profile against each route, explain the realistic options and help you prepare each stage in order.",
    ],
    highlights: [
      { label: "Main routes", value: "Express Entry, PNP" },
      { label: "Language tests", value: "Approved tests required" },
      { label: "Outcome", value: "Permanent residence" },
    ],
    eligibility: [
      "Skilled work experience in an eligible occupation, for most economic routes.",
      "Language test results at the level the route requires.",
      "Education credentials, assessed where the route requires it.",
      "Proof of settlement funds, unless an exemption applies.",
    ],
    process: [
      {
        title: "Profile assessment",
        body: "A detailed review of your education, work history, language results and family situation.",
      },
      {
        title: "Pathway plan",
        body: "A written comparison of the routes open to you and the steps each involves.",
      },
      {
        title: "Credentials and tests",
        body: "Guidance on language testing and educational credential assessment.",
      },
      {
        title: "Profile and application",
        body: "Preparation of your profile and, when invited, your full application.",
      },
      {
        title: "Landing preparation",
        body: "Practical guidance for your move once permanent residence is approved.",
      },
    ],
    documents: [
      identityDocs,
      {
        title: "Qualifications",
        items: [
          "Degree certificates and transcripts",
          "Educational credential assessment",
          "Language test results",
        ],
      },
      {
        title: "Work and funds",
        items: [
          "Reference letters from employers",
          "Proof of settlement funds",
          "Police certificates from countries of residence",
        ],
      },
    ],
    stages: [
      {
        title: "Assessment and planning",
        body: "Choosing the route and preparing credentials.",
        typical: "Often a few months, depending on tests and assessments",
      },
      {
        title: "Profile or nomination",
        body: "Entering a pool or applying for a provincial nomination.",
        typical: "Depends on draws and provincial intake",
      },
      {
        title: "Application",
        body: "Submitting the full application with medical and police checks.",
        typical: "Set by the authority and varies by route",
      },
    ],
    meta: visaMeta,
  },
  {
    kind: "visa",
    category: "immigration",
    destination: "usa",
    summary: "Guidance on family-based and employment-based immigrant visa routes.",
    overview: [
      "Permanent immigration to the United States usually follows a family-based or employment-based route, each with its own categories, petitions and waiting periods.",
      "We help you understand which categories may apply, organise your evidence and prepare for each stage. Where your matter requires a licensed US attorney, we tell you and help you find one.",
    ],
    highlights: [
      { label: "Main routes", value: "Family and employment" },
      { label: "Starts with", value: "A petition in most cases" },
      { label: "Outcome", value: "Lawful permanent residence" },
    ],
    eligibility: [
      "A qualifying family relationship with a US citizen or permanent resident, or",
      "A qualifying job offer or an employment-based category that fits your profile.",
      "Admissibility, including medical and security checks.",
    ],
    process: [
      {
        title: "Route assessment",
        body: "We review your family and professional circumstances to identify possible categories.",
      },
      {
        title: "Evidence plan",
        body: "A checklist for the petition stage and the immigrant visa stage.",
      },
      {
        title: "Petition support",
        body: "Organising and reviewing evidence for the petition, with your sponsor or employer.",
      },
      {
        title: "Visa stage",
        body: "Preparation of civil documents and readiness for the immigrant visa interview.",
      },
      {
        title: "Arrival guidance",
        body: "Practical guidance for your first weeks in the United States.",
      },
    ],
    documents: [
      identityDocs,
      {
        title: "Civil documents",
        items: [
          "Birth certificate",
          "Marriage certificate, where applicable",
          "Police certificates",
        ],
      },
      {
        title: "Sponsor evidence",
        items: [
          "Proof of the sponsor's status",
          "Evidence of the qualifying relationship or job offer",
          "Financial support documents",
        ],
      },
    ],
    stages: [
      {
        title: "Petition",
        body: "Filing and approval of the petition.",
        typical: "Varies widely by category",
      },
      {
        title: "Waiting period",
        body: "Some categories wait for a visa number to become available.",
        typical: "From none to several years, depending on category and country",
      },
      {
        title: "Immigrant visa",
        body: "Documents, medical examination and interview.",
        typical: "Set by the authority",
      },
    ],
    meta: visaMeta,
  },
];

const studyVisas: VisaOffering[] = [
  {
    kind: "visa",
    category: "study-visa",
    destination: "uk",
    summary: "University applications and Student visa preparation for the United Kingdom.",
    overview: [
      "To study in the UK you need an offer from a licensed student sponsor and a Confirmation of Acceptance for Studies (CAS). The CAS is the basis of your Student visa application.",
      "We help you choose courses that fit your record, prepare strong admission applications and then build a visa application that matches your offer and your finances.",
    ],
    highlights: [
      { label: "Visa type", value: "Student visa" },
      { label: "Key document", value: "CAS from your university" },
      { label: "Funds", value: "Must be shown in advance" },
    ],
    eligibility: [
      "An unconditional offer from a licensed student sponsor.",
      "Funds for course fees and living costs, held for the required period.",
      "English language ability at the level your course requires.",
    ],
    process: [
      {
        title: "Course shortlist",
        body: "Courses and universities matched to your record, goals and budget.",
      },
      {
        title: "Admission applications",
        body: "Support with personal statements, references and deadlines.",
      },
      { title: "Offer and CAS", body: "Meeting offer conditions and obtaining your CAS." },
      {
        title: "Visa application",
        body: "Preparation of financial evidence and the online application, then biometrics.",
      },
      {
        title: "Pre-departure",
        body: "Guidance on accommodation, arrival and your conditions as a student.",
      },
    ],
    documents: [
      identityDocs,
      {
        title: "Academic",
        items: [
          "Transcripts and certificates",
          "English language test results, where required",
          "Your CAS reference",
        ],
      },
      {
        title: "Finances",
        items: [
          "Bank statements meeting the funds requirement",
          "Sponsor letters, where a parent or sponsor is funding you",
          "Scholarship letters, where applicable",
        ],
      },
    ],
    stages: [
      {
        title: "Admissions",
        body: "Applying to universities and receiving offers.",
        typical: "Several months, set by university cycles",
      },
      {
        title: "CAS",
        body: "Meeting conditions and receiving your CAS.",
        typical: "Depends on the university",
      },
      {
        title: "Visa decision",
        body: "Assessment of your Student visa application.",
        typical: "Set by the authority",
      },
    ],
    meta: visaMeta,
  },
  {
    kind: "visa",
    category: "study-visa",
    destination: "usa",
    summary: "University admission and F-1 student visa preparation for the United States.",
    overview: [
      "Students in the United States usually hold an F-1 visa, issued on the basis of a Form I-20 from a SEVP-certified school. The process includes the SEVIS fee and an interview at a US embassy or consulate.",
      "We support you from course selection through admission to a visa interview where your plans, finances and academic record are easy to explain.",
    ],
    highlights: [
      { label: "Visa type", value: "F-1 student" },
      { label: "Key document", value: "Form I-20" },
      { label: "Interview", value: "Usually required" },
    ],
    eligibility: [
      "Admission to a SEVP-certified school and a Form I-20.",
      "Funds for tuition and living costs for the period shown on the I-20.",
      "Intent to study full time and to follow the conditions of student status.",
    ],
    process: [
      {
        title: "Course shortlist",
        body: "Programmes and institutions matched to your record, goals and budget.",
      },
      {
        title: "Admission applications",
        body: "Support with essays, test requirements, references and deadlines.",
      },
      { title: "I-20 and SEVIS", body: "Receiving your I-20 and paying the SEVIS fee." },
      { title: "Visa interview", body: "DS-160 preparation and interview readiness." },
      {
        title: "Pre-departure",
        body: "Guidance on arrival, housing and maintaining student status.",
      },
    ],
    documents: [
      identityDocs,
      {
        title: "Academic",
        items: ["Transcripts and certificates", "Test scores, where required", "Form I-20"],
      },
      {
        title: "Finances",
        items: [
          "Bank statements",
          "Sponsor affidavits and income evidence",
          "Scholarship or assistantship letters",
        ],
      },
    ],
    stages: [
      {
        title: "Admissions",
        body: "Applications and offers.",
        typical: "Several months, set by admission cycles",
      },
      {
        title: "I-20 and SEVIS",
        body: "Receiving the I-20 and paying the fee.",
        typical: "Depends on the institution",
      },
      {
        title: "Visa interview",
        body: "Appointment and decision.",
        typical: "Depends on appointment availability",
      },
    ],
    meta: visaMeta,
  },
];

const tourBase = {
  kind: "tour",
  category: "group-tours",
  meta: tourMeta,
} as const;

const tours: TourOffering[] = [
  {
    ...tourBase,
    destination: "azerbaijan",
    summary: "Six days across Baku, Gobustan and the green hills of the north.",
    overview: [
      "This tour pairs Baku's walled old city and modern waterfront with a day among the rock carvings of Gobustan and two quieter days in the mountain towns of the north.",
      "Drives are kept short and evenings are left free in Baku, so the trip feels full without feeling rushed.",
    ],
    highlights: [
      { label: "Duration", value: "6 days, 5 nights" },
      { label: "Pace", value: "Relaxed" },
      { label: "Best for", value: "Culture and landscape" },
    ],
    duration: "6 days, 5 nights",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Baku",
        body: "Airport meeting, hotel check-in and an evening walk along the boulevard.",
      },
      {
        day: "Day 2",
        title: "Old city",
        body: "A guided walk through the walled old city, followed by a free afternoon.",
      },
      {
        day: "Day 3",
        title: "Gobustan and the coast",
        body: "Rock carvings and mud volcanoes, returning to Baku for dinner.",
      },
      {
        day: "Day 4",
        title: "To the north",
        body: "Drive to the mountains with stops in villages along the way.",
      },
      {
        day: "Day 5",
        title: "Mountain day",
        body: "Cable car, forest walks and a long lunch, then back to Baku.",
      },
      { day: "Day 6", title: "Departure", body: "Breakfast and transfer to the airport." },
    ],
    inclusions: [
      "Return flights from your departure city",
      "Hotel stays with breakfast",
      "Airport transfers and tour transport",
      "Tour lead and local guides",
      "Entry fees for listed sites",
      "Visa or e-visa preparation",
    ],
    exclusions: [
      "Lunches and most dinners",
      "Travel insurance",
      "Personal expenses",
      "Optional activities",
    ],
    groupSize: "12 to 20 travellers",
    seasons: [
      { label: "Spring", body: "Mild weather and green mountain valleys." },
      { label: "Autumn", body: "Clear days and comfortable temperatures in Baku." },
    ],
    travelDocuments: [
      "Passport valid for at least six months",
      "E-visa or visa, depending on your passport",
      "Travel insurance certificate",
    ],
  },
  {
    ...tourBase,
    destination: "malaysia",
    summary: "Seven days from Kuala Lumpur to the highlands and the Langkawi coast.",
    overview: [
      "Start in Kuala Lumpur among its towers, markets and food streets, then head into the cooler highlands before finishing on the beaches and cable car of Langkawi.",
      "Internal flights replace the longest drives, leaving more time at each stop.",
    ],
    highlights: [
      { label: "Duration", value: "7 days, 6 nights" },
      { label: "Pace", value: "Moderate" },
      { label: "Best for", value: "Families" },
    ],
    duration: "7 days, 6 nights",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kuala Lumpur",
        body: "Airport meeting and check-in, with an evening at leisure.",
      },
      {
        day: "Day 2",
        title: "City day",
        body: "City landmarks, a heritage quarter and a food market dinner.",
      },
      {
        day: "Day 3",
        title: "To the highlands",
        body: "Drive to the highlands with tea estate stops.",
      },
      {
        day: "Day 4",
        title: "Highlands",
        body: "Morning walk and a free afternoon, returning to Kuala Lumpur.",
      },
      {
        day: "Day 5",
        title: "Fly to Langkawi",
        body: "Short flight and an afternoon on the beach.",
      },
      { day: "Day 6", title: "Island day", body: "Cable car and island boat trip." },
      { day: "Day 7", title: "Departure", body: "Breakfast and transfer for the flight home." },
    ],
    inclusions: [
      "Return international flights",
      "Internal flight to Langkawi",
      "Hotel stays with breakfast",
      "Transfers and tour transport",
      "Tour lead and local guides",
      "Entry fees for listed sites",
    ],
    exclusions: [
      "Lunches and most dinners",
      "Travel insurance",
      "Personal expenses",
      "Optional activities",
    ],
    groupSize: "12 to 24 travellers",
    seasons: [
      { label: "Dry months", body: "Better beach weather on the west coast." },
      { label: "School holidays", body: "Popular family departures that fill early." },
    ],
    travelDocuments: [
      "Passport valid for at least six months",
      "Entry requirements confirmed for each passport",
      "Travel insurance certificate",
    ],
  },
  {
    ...tourBase,
    destination: "thailand",
    summary: "Seven days of Bangkok's temples and markets, then the southern coast.",
    overview: [
      "Three days in Bangkok cover the Grand Palace area, the river and the city's markets. The second half of the trip moves south for island and coast days.",
      "Rooms are chosen close to the places you will spend your evenings, so there is little time lost in traffic.",
    ],
    highlights: [
      { label: "Duration", value: "7 days, 6 nights" },
      { label: "Pace", value: "Moderate" },
      { label: "Best for", value: "First-time visitors" },
    ],
    duration: "7 days, 6 nights",
    itinerary: [
      { day: "Day 1", title: "Arrival in Bangkok", body: "Airport meeting and hotel check-in." },
      {
        day: "Day 2",
        title: "Temples and river",
        body: "Grand Palace area and a river boat in the afternoon.",
      },
      { day: "Day 3", title: "Markets", body: "Morning market visit and a free afternoon." },
      {
        day: "Day 4",
        title: "Fly south",
        body: "Short flight to the coast and an evening on the beach.",
      },
      {
        day: "Day 5",
        title: "Island trip",
        body: "Boat trip to nearby islands with time to swim.",
      },
      { day: "Day 6", title: "Free day", body: "Rest, explore or choose an optional activity." },
      { day: "Day 7", title: "Departure", body: "Breakfast and transfer to the airport." },
    ],
    inclusions: [
      "Return international flights",
      "Internal flight to the coast",
      "Hotel stays with breakfast",
      "Transfers and tour transport",
      "Tour lead and local guides",
      "Island boat trip",
    ],
    exclusions: [
      "Lunches and most dinners",
      "Travel insurance",
      "Personal expenses",
      "Optional activities",
    ],
    groupSize: "12 to 24 travellers",
    seasons: [
      { label: "Cool season", body: "The most comfortable months for city days." },
      { label: "Shoulder months", body: "Quieter islands and good value." },
    ],
    travelDocuments: [
      "Passport valid for at least six months",
      "Entry requirements confirmed for each passport",
      "Travel insurance certificate",
    ],
  },
  {
    ...tourBase,
    destination: "indonesia",
    summary: "Six days in Bali, from the rice terraces of Ubud to the southern cliffs.",
    overview: [
      "The tour divides its time between Ubud, with its terraces, temples and craft villages, and the coast of southern Bali.",
      "Two afternoons are left free, because Bali is best enjoyed with some time to slow down.",
    ],
    highlights: [
      { label: "Duration", value: "6 days, 5 nights" },
      { label: "Pace", value: "Relaxed" },
      { label: "Best for", value: "Couples and families" },
    ],
    duration: "6 days, 5 nights",
    itinerary: [
      { day: "Day 1", title: "Arrival in Bali", body: "Airport meeting and transfer to Ubud." },
      {
        day: "Day 2",
        title: "Terraces and temples",
        body: "Rice terraces in the morning and a temple visit in the afternoon.",
      },
      {
        day: "Day 3",
        title: "Craft villages",
        body: "Morning village visits and a free afternoon.",
      },
      {
        day: "Day 4",
        title: "To the coast",
        body: "Transfer south with a stop at a coastal temple at sunset.",
      },
      {
        day: "Day 5",
        title: "Beach day",
        body: "A free day on the coast, with optional activities.",
      },
      { day: "Day 6", title: "Departure", body: "Breakfast and transfer to the airport." },
    ],
    inclusions: [
      "Return international flights",
      "Hotel stays with breakfast",
      "Transfers and tour transport",
      "Tour lead and local guides",
      "Entry fees for listed sites",
    ],
    exclusions: [
      "Lunches and most dinners",
      "Travel insurance",
      "Arrival fees or tourist levies, where charged",
      "Personal expenses",
    ],
    groupSize: "10 to 20 travellers",
    seasons: [
      { label: "Dry season", body: "Settled weather and clear sunsets." },
      {
        label: "Wet season",
        body: "Greener landscapes and fewer visitors, with afternoon showers.",
      },
    ],
    travelDocuments: [
      "Passport valid for at least six months",
      "Visa on arrival or e-visa, depending on your passport",
      "Travel insurance certificate",
    ],
  },
];

export const offerings: Offering[] = [...visitVisas, ...tours, ...immigrationVisas, ...studyVisas];
