/**
 * Primary navigation. Exactly five tabs. Services and Offices menus are
 * generated from content, so a new category or office appears automatically.
 */
export type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "services"; label: string; href: string }
  | { kind: "offices"; label: string; href: string }
  | { kind: "about"; label: string; href: string };

export const primaryNav: NavItem[] = [
  { kind: "link", label: "Home", href: "/" },
  { kind: "services", label: "Services", href: "/services" },
  { kind: "about", label: "About", href: "/about" },
  { kind: "link", label: "Contact", href: "/contact" },
  { kind: "offices", label: "Offices", href: "/offices" },
];

/** In-page sections of /about, used by the About dropdown and the sticky in-page nav. */
export const aboutSections = [
  { id: "story", label: "Our story", descriptor: "How SKYMIG began" },
  { id: "mission", label: "Mission and vision", descriptor: "What we work towards" },
  { id: "values", label: "Values", descriptor: "How we work with clients" },
  { id: "what-we-do", label: "What we do", descriptor: "Our services at a glance" },
  { id: "journey", label: "Our journey", descriptor: "Milestones so far" },
  { id: "leadership", label: "Leadership", descriptor: "The people who lead SKYMIG" },
  { id: "faq", label: "Questions", descriptor: "About the company" },
] as const;

export const primaryCta = { label: "Book a Consultation", href: "/contact" } as const;

export const footerQuickLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Offices", href: "/offices" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
