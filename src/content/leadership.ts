import { placeholder } from "@/schemas/common";
import type { Person } from "@/schemas/company";

/** Placeholder leadership. Rendered with monogram avatars only, never stock faces. */
const personMeta = placeholder("Replace with the real name, title and short biography.", [
  "name",
  "role",
  "bio",
]);

export const leadership: Person[] = [
  {
    slug: "managing-director",
    name: "Name Surname",
    role: "Founder and Managing Director",
    bio: "Leads the group's strategy and the head office team, and still reviews complex cases personally.",
    featured: true,
    meta: personMeta,
  },
  {
    slug: "director-visa-services",
    name: "Name Surname",
    role: "Director, Visa Services",
    bio: "Oversees visit visa advice across every office and sets the document standards our advisers work to.",
    featured: true,
    meta: personMeta,
  },
  {
    slug: "director-immigration-study",
    name: "Name Surname",
    role: "Director, Immigration and Study",
    bio: "Leads the immigration and study practices, from pathway planning to university admissions.",
    featured: true,
    meta: personMeta,
  },
  {
    slug: "head-group-tours",
    name: "Name Surname",
    role: "Head of Group Tours",
    bio: "Designs each itinerary and works with local partners on hotels, guides and transport.",
    featured: false,
    meta: personMeta,
  },
  {
    slug: "regional-director-europe",
    name: "Name Surname",
    role: "Regional Director, Europe",
    bio: "Leads the London and Manchester offices and our work with clients based in Europe.",
    featured: false,
    meta: personMeta,
  },
];
