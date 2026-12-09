/** WhatsApp click-to-chat link from an E.164 number, with an optional prefilled message. */
export function whatsappUrl(e164: string, text?: string) {
  const digits = e164.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
