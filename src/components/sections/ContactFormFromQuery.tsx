"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, type ContactFormOptions } from "./ContactForm";

/**
 * Reads ?category=&country=&office= and prefills the form.
 * Render inside <Suspense> with a plain <ContactForm> as the fallback.
 */
export function ContactFormFromQuery({
  options,
  showDevHints,
}: {
  options: ContactFormOptions;
  showDevHints?: boolean;
}) {
  const params = useSearchParams();
  const initial = {
    category: params.get("category") ?? undefined,
    country: params.get("country") ?? undefined,
    office: params.get("office") ?? undefined,
  };
  return (
    <ContactForm
      key={params.toString()}
      options={options}
      initial={initial}
      showDevHints={showDevHints}
    />
  );
}
