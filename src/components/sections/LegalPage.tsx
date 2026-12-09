import { TriangleAlert } from "lucide-react";
import { legalReviewNotice, type LegalDoc } from "@/content/legal";
import { getSite } from "@/lib/data";
import { fill } from "@/lib/format";
import { ph } from "@/lib/placeholder";
import { Container } from "@/components/ui/Container";
import { PageHero } from "./PageHero";

/** Shared layout for Privacy and Terms: hero, review notice, contents list and numbered sections. */
export async function LegalPage({ doc }: { doc: LegalDoc }) {
  const site = await getSite();
  const tokens = { legalName: site.legalName, email: site.contact.email };

  return (
    <>
      <PageHero
        crumbs={[{ label: doc.title, href: `/${doc.slug}` }]}
        eyebrow="Legal"
        title={doc.title}
        body={fill(doc.intro, tokens)}
        className="pb-10"
      />
      <Container className="pb-section">
        {doc.meta.placeholder && (
          <p
            role="note"
            className="flex gap-3 rounded-lg border border-line bg-paper p-5 text-small"
          >
            <TriangleAlert
              aria-hidden="true"
              strokeWidth={1.5}
              className="mt-0.5 size-4 shrink-0"
            />
            <span>
              <strong className="font-semibold">Requires legal review.</strong> {legalReviewNotice}
            </span>
          </p>
        )}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8" {...ph(doc.meta)}>
          <nav aria-label="Contents" className="lg:col-span-3">
            <p className="text-small text-muted">Last updated: {doc.updated}</p>
            <ol className="mt-6 space-y-2 text-small lg:sticky lg:top-28">
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted hover:text-ink">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-prose lg:col-span-8 lg:col-start-5">
            {doc.sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <h2 id={`${s.id}-title`} className="text-h4 font-bold">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4 space-y-4 text-muted">
                  {s.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{fill(p, tokens)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
