import Link from "next/link";
import { buildYear } from "@/config/site";
import { footerQuickLinks, legalLinks } from "@/config/navigation";
import { footerCopy, roleLabel, ui } from "@/content/copy/common";
import {
  getCategories,
  getOfferingsByCategory,
  getOfficesByCountry,
  getSite,
  officeHref,
} from "@/lib/data";
import { isReal, ph } from "@/lib/placeholder";
import { whatsappUrl } from "@/lib/contact";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { Flag } from "@/components/ui/Flag";
import { SocialIcon, socialLabel } from "@/components/ui/SocialIcon";

const heading = "text-eyebrow font-semibold uppercase text-muted-dark";
const link = "text-small text-white/85 transition-colors hover:text-white";

/** Charcoal footer, built entirely from config and content. */
export async function Footer() {
  const [site, categories, officeCountries] = await Promise.all([
    getSite(),
    getCategories(),
    getOfficesByCountry(),
  ]);
  const categoryOfferings = await Promise.all(
    categories.map((c) => getOfferingsByCategory(c.slug)),
  );
  const registrations = site.registrations.filter((r) => isReal(r.meta));

  return (
    <footer className="tone-dark bg-charcoal text-white">
      <Container className="grid gap-12 pt-20 pb-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex h-10" aria-label="SKYMIG home">
            <Logo className="h-full" />
          </Link>
          <p className="mt-6 max-w-xs text-small text-muted-dark">{footerCopy.description}</p>
          <dl className="mt-8 space-y-3 text-small" {...ph(site.meta)}>
            <div>
              <dt className="sr-only">{ui.callUs}</dt>
              <dd>
                <a href={`tel:${site.contact.phone.e164}`} className={link}>
                  {site.contact.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">{ui.email}</dt>
              <dd>
                <a href={`mailto:${site.contact.email}`} className={link}>
                  {site.contact.email}
                </a>
              </dd>
            </div>
            {site.contact.whatsapp && (
              <div>
                <dt className="sr-only">{ui.whatsapp}</dt>
                <dd>
                  <a
                    href={whatsappUrl(site.contact.whatsapp.e164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    {ui.whatsapp} {site.contact.whatsapp.display}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="sr-only">{ui.hours}</dt>
              <dd className="text-muted-dark">{site.contact.hours}</dd>
            </div>
          </dl>
          {site.socials.length > 0 && (
            <ul className="mt-8 flex gap-2" aria-label={footerCopy.followTitle}>
              {site.socials.map((s) => (
                <li key={s.network} {...ph(s.meta)}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-md border border-line-dark text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    <SocialIcon network={s.network} className="size-[18px]" />
                    <span className="sr-only">{socialLabel[s.network]}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label={footerCopy.servicesTitle} className="lg:col-span-4">
          <h2 className={heading}>{footerCopy.servicesTitle}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
            {categories.map((c, i) => (
              <div key={c.slug}>
                <Link
                  href={`/services/${c.slug}`}
                  className="text-small font-semibold text-white hover:text-sky-light"
                >
                  {c.name}
                </Link>
                <ul className="mt-3 space-y-2">
                  {categoryOfferings[i]?.map((o) => (
                    <li key={o.href}>
                      <Link href={o.href} className={link}>
                        {o.destinationEntity.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <nav aria-label={footerCopy.officesTitle} className="lg:col-span-2">
          <h2 className={heading}>{footerCopy.officesTitle}</h2>
          <div className="mt-6 space-y-6">
            {officeCountries.map((g) => (
              <div key={g.iso2}>
                <p className="flex items-center gap-2 text-small font-semibold">
                  <Flag flag={g.iso2} />
                  {g.name}
                </p>
                <ul className="mt-2 space-y-2">
                  {g.offices.map((o) => (
                    <li key={o.slug}>
                      <Link href={officeHref(o.slug)} className={link}>
                        {o.city}
                        {o.role === "head" && (
                          <span className="ml-2 text-sky-light">{roleLabel.head}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <nav aria-label={footerCopy.companyTitle} className="lg:col-span-2">
          <h2 className={heading}>{footerCopy.companyTitle}</h2>
          <ul className="mt-6 space-y-2">
            {footerQuickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Container>
        <div className="border-t border-line-dark py-8" {...ph(site.disclaimer.meta)}>
          <h2 className={heading}>{site.disclaimer.title}</h2>
          <div className="mt-3 grid gap-3 text-small text-muted-dark md:grid-cols-3 md:gap-8">
            {site.disclaimer.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {registrations.length > 0 && (
            <ul
              className="mt-6 space-y-1 text-small text-muted-dark"
              aria-label={footerCopy.registrationsTitle}
            >
              {registrations.map((r) => (
                <li key={r.number}>
                  {r.body}, {r.jurisdiction}: {r.number}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-4 border-t border-line-dark py-6 text-small text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {buildYear} {site.name}. {footerCopy.rights}
          </p>
          <ul className="flex gap-6">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
