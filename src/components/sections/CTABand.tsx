import { ctaDefaults } from "@/content/copy/common";
import { getSite } from "@/lib/data";
import { whatsappUrl } from "@/lib/contact";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section, type Tone } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export type CTABandProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Show the WhatsApp button (only renders when a number exists in config). */
  whatsapp?: boolean;
  whatsappMessage?: string;
  tone?: Extract<Tone, "ink" | "paper" | "white">;
  layout?: "split" | "stacked";
};

/**
 * Closing call-to-action band. Compose per page: change the copy, tone,
 * layout and actions so it never reads as the same block repeated.
 */
export async function CTABand({
  eyebrow = ctaDefaults.eyebrow,
  title = ctaDefaults.title,
  body = ctaDefaults.body,
  primary = ctaDefaults.primary,
  secondary,
  whatsapp = true,
  whatsappMessage,
  tone = "ink",
  layout = "split",
}: CTABandProps) {
  const site = await getSite();
  const dark = tone === "ink";
  const wa = whatsapp && site.contact.whatsapp;

  const actions = (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={primary.href} variant={dark ? "inverse" : "primary"}>
        {primary.label}
      </ButtonLink>
      {wa && (
        <ButtonLink
          href={whatsappUrl(site.contact.whatsapp!.e164, whatsappMessage)}
          external
          variant={dark ? "secondary-dark" : "secondary"}
        >
          <WhatsAppIcon className="size-4" />
          {ctaDefaults.whatsappLabel}
        </ButtonLink>
      )}
      {secondary && (
        <ButtonLink href={secondary.href} variant={dark ? "secondary-dark" : "secondary"}>
          {secondary.label}
        </ButtonLink>
      )}
    </div>
  );

  return (
    <Section tone={tone} labelledBy="cta-title">
      <Container>
        {layout === "split" ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{eyebrow}</Eyebrow>
              <Heading level={2} id="cta-title" text={title} className="mt-5" />
            </div>
            <div className="lg:col-span-5">
              <p className="text-lead text-muted [.tone-dark_&]:text-muted-dark">{body}</p>
              <div className="mt-8">{actions}</div>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">{eyebrow}</Eyebrow>
            <Heading level={2} id="cta-title" text={title} className="mt-5" />
            <p className="mx-auto mt-6 max-w-prose text-lead text-muted [.tone-dark_&]:text-muted-dark">
              {body}
            </p>
            <div className="mt-8 flex justify-center">{actions}</div>
          </div>
        )}
      </Container>
    </Section>
  );
}
