/**
 * Shared interface copy: navigation labels, CTA band defaults, footer text.
 * Page-specific copy lives in the sibling files (home.ts, services.ts ...).
 */
export const ui = {
  skipLink: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  breadcrumb: "Breadcrumb",
  callUs: "Call",
  whatsapp: "WhatsApp",
  whatsappFloating: "Chat with SKYMIG on WhatsApp",
  email: "Email",
  hours: "Opening hours",
  allServices: "View all services",
  allOffices: "View all offices",
  aboutSkymig: "About SKYMIG",
  headOffice: "Head office",
  regionalOffice: "Regional office",
  branchOffice: "Branch office",
  viewOffice: "View office",
  openMap: "Open in maps",
  destinations: "Destinations",
  servicesMenuIntro:
    "One team across every service. Choose a category or go straight to a destination.",
  officesMenuIntro: "Offices grouped by country. Every office can take your enquiry.",
  aboutMenuIntro: "Who we are, how we work and the people who lead SKYMIG.",
};

export const roleLabel = {
  head: ui.headOffice,
  regional: ui.regionalOffice,
  branch: ui.branchOffice,
} as const;

export const footerCopy = {
  description:
    "An international consultancy for visit visas, group tours, immigration and study visas.",
  servicesTitle: "Services",
  officesTitle: "Offices",
  companyTitle: "Company",
  contactTitle: "Contact",
  followTitle: "Follow",
  registrationsTitle: "Registrations",
  rights: "All rights reserved.",
};

/** Default closing CTA band. Pages pass their own variant where it reads better. */
export const ctaDefaults = {
  eyebrow: "Start here",
  title: "Talk to an adviser about *your* plans.",
  body: "Tell us where you want to go and why. We will explain the route that fits, what it involves and what it costs, before you commit to anything.",
  primary: { label: "Book a Consultation", href: "/contact" },
  whatsappLabel: "Message on WhatsApp",
};

export const notFoundCopy = {
  eyebrow: "Error 404",
  title: "This page has *moved* or never existed.",
  body: "The link may be out of date. These pages are a good place to continue.",
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Offices", href: "/offices" },
    { label: "Contact", href: "/contact" },
  ],
};
