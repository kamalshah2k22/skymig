import { Phone } from "lucide-react";
import { aboutSections } from "@/config/navigation";
import {
  getCategories,
  getOfferingsByCategory,
  getOfficesByCountry,
  getSite,
  officeHref,
} from "@/lib/data";
import { ui } from "@/content/copy/common";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappUrl } from "@/lib/contact";
import { HeaderBar } from "./HeaderBar";
import type { MenuData } from "./menu-data";

/** Site header: utility strip (scrolls away) and a sticky main bar with menus. */
export async function Header() {
  const [site, categories, officeCountries] = await Promise.all([
    getSite(),
    getCategories(),
    getOfficesByCountry(),
  ]);
  const data: MenuData = {
    categories: await Promise.all(
      categories.map(async (c) => ({
        slug: c.slug,
        name: c.name,
        descriptor: c.descriptor,
        href: `/services/${c.slug}`,
        offerings: (await getOfferingsByCategory(c.slug)).map((o) => ({
          name: o.destinationEntity.name,
          href: o.href,
          flag: o.destinationEntity.flag,
        })),
      })),
    ),
    officeCountries: officeCountries.map((g) => ({
      name: g.name,
      iso2: g.iso2,
      offices: g.offices.map((o) => ({ city: o.city, role: o.role, href: officeHref(o.slug) })),
    })),
    aboutSections,
    contact: {
      phone: site.contact.phone,
      whatsapp: site.contact.whatsapp,
      email: site.contact.email,
    },
  };

  return (
    <>
      <div
        className="tone-dark hidden bg-ink text-small text-muted-dark lg:block"
        {...(site.meta.placeholder ? { "data-placeholder": "Contact details" } : {})}
      >
        <Container className="flex h-10 items-center justify-between">
          <p>{site.contact.hours}</p>
          <ul className="flex items-center gap-6">
            <li>
              <a
                href={`tel:${site.contact.phone.e164}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
                <span className="sr-only">{ui.callUs} </span>
                {site.contact.phone.display}
              </a>
            </li>
            {site.contact.whatsapp && (
              <li>
                <a
                  href={whatsappUrl(site.contact.whatsapp.e164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-3.5" />
                  {ui.whatsapp}
                </a>
              </li>
            )}
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="transition-colors hover:text-white"
              >
                {site.contact.email}
              </a>
            </li>
          </ul>
        </Container>
      </div>
      <HeaderBar data={data} />
    </>
  );
}
