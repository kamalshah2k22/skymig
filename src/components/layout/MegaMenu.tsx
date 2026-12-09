"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { roleLabel, ui } from "@/content/copy/common";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Flag } from "@/components/ui/Flag";
import { cn } from "@/lib/cn";
import type { MenuData } from "./menu-data";

/**
 * Desktop mega-menu panel. Rendered for Services (four category columns with
 * destinations), About (section anchors) and Offices (grouped by country).
 * Hidden panels are inert so they never receive focus.
 */
export function MegaMenuPanel({
  kind,
  data,
  open,
  onMouseEnter,
  onNavigate,
}: {
  kind: "services" | "about" | "offices";
  data: MenuData;
  open: boolean;
  onMouseEnter: () => void;
  onNavigate: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Close after following any link, including same-page anchors.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a")) onNavigate();
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [onNavigate]);

  return (
    <div
      ref={ref}
      id={`menu-${kind}`}
      inert={!open}
      onMouseEnter={onMouseEnter}
      className={cn(
        "absolute inset-x-0 top-full hidden border-b border-line bg-white lg:block",
        "duration-300 ease-(--ease-out-soft) motion-reduce:transition-none",
        // Visibility switches instantly on open (so focus can move in) and fades out on close.
        open
          ? "visible translate-y-0 opacity-100 transition-[opacity,transform]"
          : "invisible -translate-y-1 opacity-0 transition-[opacity,transform,visibility]",
      )}
    >
      <div className="mx-auto grid max-w-site grid-cols-12 gap-8 px-gutter py-10">
        {kind === "services" && <ServicesMenu data={data} />}
        {kind === "about" && <AboutMenu data={data} />}
        {kind === "offices" && <OfficesMenu data={data} />}
      </div>
    </div>
  );
}

function Intro({ text, href, label }: { text: string; href: string; label: string }) {
  return (
    <div className="col-span-3 flex flex-col justify-between gap-6 border-r border-line pr-8">
      <p className="text-small text-muted">{text}</p>
      <ArrowLink href={href}>{label}</ArrowLink>
    </div>
  );
}

function ServicesMenu({ data }: { data: MenuData }) {
  return (
    <>
      <Intro text={ui.servicesMenuIntro} href="/services" label={ui.allServices} />
      <div className="col-span-9 grid grid-cols-4 gap-8">
        {data.categories.map((c) => (
          <div key={c.slug}>
            <Link href={c.href} className="group block">
              <span className="font-display text-h4 font-bold group-hover:text-sky">{c.name}</span>
              <span className="mt-1 block text-small text-muted">{c.descriptor}</span>
            </Link>
            <ul className="mt-5 space-y-1 border-t border-line pt-4">
              {c.offerings.map((o) => (
                <li key={o.href}>
                  <Link
                    href={o.href}
                    className="flex items-center gap-2.5 rounded-sm py-1.5 text-small text-ink transition-colors hover:text-sky"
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
    </>
  );
}

function AboutMenu({ data }: { data: MenuData }) {
  return (
    <>
      <Intro text={ui.aboutMenuIntro} href="/about" label={ui.aboutSkymig} />
      <ul className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-2">
        {data.aboutSections.map((s) => (
          <li key={s.id}>
            <Link href={`/about#${s.id}`} className="group block rounded-sm py-3">
              <span className="block text-small font-semibold group-hover:text-sky">{s.label}</span>
              <span className="block text-small text-muted">{s.descriptor}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function OfficesMenu({ data }: { data: MenuData }) {
  return (
    <>
      <Intro text={ui.officesMenuIntro} href="/offices" label={ui.allOffices} />
      <div className="col-span-9 grid grid-cols-3 gap-8">
        {data.officeCountries.map((g) => (
          <div key={g.iso2}>
            <p className="flex items-center gap-2.5 text-eyebrow font-semibold text-muted uppercase">
              <Flag flag={g.iso2} />
              {g.name}
            </p>
            <ul className="mt-4 space-y-1 border-t border-line pt-3">
              {g.offices.map((o) => (
                <li key={o.href}>
                  <Link
                    href={o.href}
                    className="group flex items-baseline justify-between gap-3 py-1.5"
                  >
                    <span className="font-display text-h4 font-bold group-hover:text-sky">
                      {o.city}
                    </span>
                    <span
                      className={cn(
                        "text-small",
                        o.role === "head" ? "font-semibold text-sky" : "text-muted",
                      )}
                    >
                      {roleLabel[o.role]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
