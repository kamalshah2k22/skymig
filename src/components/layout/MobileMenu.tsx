"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Phone, X } from "lucide-react";
import { primaryCta, primaryNav } from "@/config/navigation";
import { roleLabel, ui } from "@/content/copy/common";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Flag } from "@/components/ui/Flag";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappUrl } from "@/lib/contact";
import type { MenuData } from "./menu-data";

/**
 * Full-screen mobile menu built on the native modal <dialog>: the browser traps
 * focus, makes the page inert and closes on Escape. Sections use <details>
 * so they work without extra scripting.
 */
export function MobileMenu({
  data,
  open,
  onClose,
}: {
  data: MenuData;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onCancelOrClose = () => onClose();
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a")) onClose();
    };
    dialog.addEventListener("close", onCancelOrClose);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onCancelOrClose);
      dialog.removeEventListener("click", onClick);
    };
  }, [onClose]);

  const summary =
    "flex cursor-pointer list-none items-center justify-between py-4 font-display text-h3 font-bold [&::-webkit-details-marker]:hidden";

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label={ui.mainNav}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink backdrop:bg-ink/40 open:flex open:flex-col lg:hidden"
    >
      <div className="flex h-header shrink-0 items-center justify-between border-b border-line px-gutter">
        <Logo className="h-8" />
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.closeMenu}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-md"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </button>
      </div>

      <nav aria-label={ui.mainNav} className="flex-1 overflow-y-auto px-gutter py-4">
        <ul className="divide-y divide-line">
          {primaryNav.map((item) => {
            if (item.kind === "link") {
              return (
                <li key={item.href}>
                  <Link href={item.href} className="block py-4 font-display text-h3 font-bold">
                    {item.label}
                  </Link>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <details className="group">
                  <summary className={summary}>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-h3 font-normal text-muted transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-6">
                    <Link href={item.href} className="link text-small font-semibold">
                      {item.kind === "services"
                        ? ui.allServices
                        : item.kind === "offices"
                          ? ui.allOffices
                          : ui.aboutSkymig}
                    </Link>
                    {item.kind === "services" && (
                      <div className="mt-5 grid gap-6 sm:grid-cols-2">
                        {data.categories.map((c) => (
                          <div key={c.slug}>
                            <Link href={c.href} className="font-semibold">
                              {c.name}
                            </Link>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {c.offerings.map((o) => (
                                <li key={o.href}>
                                  <Link
                                    href={o.href}
                                    className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-line px-3 text-small"
                                  >
                                    <Flag flag={o.flag} />
                                    {o.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    {item.kind === "offices" && (
                      <ul className="mt-4 space-y-1">
                        {data.officeCountries.flatMap((g) =>
                          g.offices.map((o) => (
                            <li key={o.href}>
                              <Link
                                href={o.href}
                                className="flex min-h-11 items-center justify-between gap-3"
                              >
                                <span className="flex items-center gap-2.5 font-semibold">
                                  <Flag flag={g.iso2} />
                                  {o.city}
                                </span>
                                <span className="text-small text-muted">{roleLabel[o.role]}</span>
                              </Link>
                            </li>
                          )),
                        )}
                      </ul>
                    )}
                    {item.kind === "about" && (
                      <ul className="mt-4 space-y-1">
                        {data.aboutSections.map((s) => (
                          <li key={s.id}>
                            <Link href={`/about#${s.id}`} className="flex min-h-11 items-center">
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-line px-gutter py-5">
        <ButtonLink href={primaryCta.href} variant="accent" className="w-full">
          {primaryCta.label}
        </ButtonLink>
        <div className="mt-4 flex items-center justify-center gap-6 text-small">
          <a
            href={`tel:${data.contact.phone.e164}`}
            className="inline-flex min-h-11 items-center gap-2"
          >
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
            {data.contact.phone.display}
          </a>
          {data.contact.whatsapp && (
            <a
              href={whatsappUrl(data.contact.whatsapp.e164)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2"
            >
              <WhatsAppIcon className="size-4" />
              {ui.whatsapp}
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
