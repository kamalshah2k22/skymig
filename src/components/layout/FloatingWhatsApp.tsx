import { features } from "@/config/site";
import { ui } from "@/content/copy/common";
import { getSite } from "@/lib/data";
import { whatsappUrl } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Small fixed WhatsApp button. Renders only when a WhatsApp number exists in config. */
export async function FloatingWhatsApp() {
  const site = await getSite();
  if (!features.floatingWhatsApp || !site.contact.whatsapp) return null;
  return (
    <a
      href={whatsappUrl(site.contact.whatsapp.e164)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsappFloating}
      className="fixed right-4 bottom-4 z-30 inline-flex size-13 items-center justify-center rounded-full bg-ink text-white shadow-[0_6px_24px_-8px_rgba(10,10,10,0.45)] ring-1 ring-white/10 transition-colors hover:bg-charcoal sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
