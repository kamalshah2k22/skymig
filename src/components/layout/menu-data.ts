import type { Flag } from "@/schemas/destination";
import type { OfficeRole } from "@/schemas/office";

/** Serializable navigation data passed from the server Header to client menus. */
export type MenuData = {
  categories: Array<{
    slug: string;
    name: string;
    descriptor: string;
    href: string;
    offerings: Array<{ name: string; href: string; flag: Flag }>;
  }>;
  officeCountries: Array<{
    name: string;
    iso2: string;
    offices: Array<{ city: string; role: OfficeRole; href: string }>;
  }>;
  aboutSections: ReadonlyArray<{ id: string; label: string; descriptor: string }>;
  contact: {
    phone: { display: string; e164: string };
    whatsapp?: { display: string; e164: string };
    email: string;
  };
};
