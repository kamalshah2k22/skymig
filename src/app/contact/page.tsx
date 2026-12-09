import Link from "next/link";
import { Suspense } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { contactCopy } from "@/content/copy/contact";
import { roleLabel } from "@/content/copy/common";
import { getFaqs, getOffices, getSite, officeHref } from "@/lib/data";
import { getContactFormOptions, showDevHints } from "@/lib/contact-options";
import { whatsappUrl } from "@/lib/contact";
import { ph } from "@/lib/placeholder";
import { pageMetadata } from "@/lib/seo/metadata";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Flag } from "@/components/ui/Flag";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactFormFromQuery } from "@/components/sections/ContactFormFromQuery";
import { FAQ } from "@/components/sections/FAQ";

const c = contactCopy;

export const metadata = pageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: "/contact",
});

export default async function ContactPage() {
  const [site, offices, faqs, options] = await Promise.all([
    getSite(),
    getOffices(),
    getFaqs("contact"),
    getContactFormOptions(),
  ]);

  return (
    <>
      <PageHero
        crumbs={[{ label: c.meta.title, href: "/contact" }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        body={c.hero.body}
        className="pb-12 md:pb-16"
      />

      <section aria-label={c.form.title} className="bg-paper py-section-sm">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Suspense fallback={<ContactForm options={options} showDevHints={showDevHints} />}>
                <ContactFormFromQuery options={options} showDevHints={showDevHints} />
              </Suspense>
            </div>

            <aside
              className="space-y-10 lg:col-span-4 lg:col-start-9"
              aria-label={c.aside.contactTitle}
            >
              <div {...ph(site.meta)}>
                <h2 className="text-h4 font-bold">{c.aside.contactTitle}</h2>
                <dl className="mt-5 space-y-4 text-small">
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">{c.aside.phone}</span>
                      <Phone aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
                    </dt>
                    <dd>
                      <a
                        href={`tel:${site.contact.phone.e164}`}
                        className="font-semibold hover:text-sky"
                      >
                        {site.contact.phone.display}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">{c.aside.email}</span>
                      <Mail aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="font-semibold hover:text-sky"
                      >
                        {site.contact.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">{c.aside.hours}</span>
                      <Clock aria-hidden="true" strokeWidth={1.5} className="size-4 text-muted" />
                    </dt>
                    <dd className="text-muted">{site.contact.hours}</dd>
                  </div>
                </dl>
                {site.contact.whatsapp && (
                  <ButtonLink
                    href={whatsappUrl(site.contact.whatsapp.e164)}
                    external
                    variant="secondary"
                    className="mt-6"
                  >
                    <WhatsAppIcon className="size-4" />
                    {c.aside.whatsapp}
                  </ButtonLink>
                )}
              </div>

              <div>
                <h2 className="text-h4 font-bold">{c.aside.officesTitle}</h2>
                <ul className="mt-4 border-t border-line">
                  {offices.map((o) => (
                    <li key={o.slug} className="border-b border-line">
                      <Link
                        href={officeHref(o.slug)}
                        className="flex min-h-12 items-center justify-between gap-3 py-2 text-small"
                      >
                        <span className="flex items-center gap-2.5 font-semibold">
                          <Flag flag={o.country.iso2} />
                          {o.city}
                        </span>
                        <span className={o.role === "head" ? "text-sky" : "text-muted"}>
                          {roleLabel[o.role]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-h4 font-bold">{c.aside.faqTitle}</h2>
                <div className="mt-4">
                  <FAQ faqs={faqs} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
