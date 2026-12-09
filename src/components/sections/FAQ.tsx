import type { Faq } from "@/schemas/company";
import { faqLd } from "@/lib/seo/jsonld";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";

/** FAQ accordion with FAQPage structured data (emitted only for approved, non-placeholder answers). */
export function FAQ({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 3 | 4 }) {
  return (
    <>
      <Accordion
        headingLevel={headingLevel}
        items={faqs.map((f) => ({
          id: f.id,
          title: f.question,
          content: <p>{f.answer}</p>,
          placeholder: f.meta.placeholder ? (f.meta.note ?? "placeholder") : undefined,
        }))}
      />
      <JsonLd data={faqLd(faqs)} />
    </>
  );
}
