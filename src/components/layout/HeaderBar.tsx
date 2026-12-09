"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { primaryCta, primaryNav, type NavItem } from "@/config/navigation";
import { ui } from "@/content/copy/common";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { MegaMenuPanel } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import type { MenuData } from "./menu-data";

type PanelKind = Exclude<NavItem["kind"], "link">;

/**
 * Sticky main bar. Desktop menus open on click or hover (with intent delay),
 * close on Escape (focus returns to the trigger), outside click or navigation.
 * ArrowDown on a trigger opens its panel and focuses the first link.
 */
export function HeaderBar({ data }: { data: MenuData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<PanelKind | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<PanelKind, HTMLButtonElement | null>>>({});
  const hoverTimer = useRef<number | undefined>(undefined);
  const focusFirstOnOpen = useRef(false);

  // After a keyboard open has committed (panel no longer inert), move focus into it.
  useEffect(() => {
    if (!open || !focusFirstOnOpen.current) return;
    focusFirstOnOpen.current = false;
    barRef.current?.querySelector<HTMLAnchorElement>(`#menu-${open} a`)?.focus();
  }, [open]);

  const close = useCallback((returnFocus = false) => {
    setOpen((current) => {
      if (returnFocus && current) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const hoverOpen = (kind: PanelKind | null) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(kind), kind ? 120 : 220);
  };

  const onTriggerKey = (e: React.KeyboardEvent, kind: PanelKind) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open === kind) {
        barRef.current?.querySelector<HTMLAnchorElement>(`#menu-${kind} a`)?.focus();
        return;
      }
      focusFirstOnOpen.current = true;
      setOpen(kind);
    }
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div
      ref={barRef}
      className={cn(
        "sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-line shadow-[0_1px_0_0_rgba(10,10,10,0.02)]"
          : "border-transparent",
      )}
      onMouseLeave={() => hoverOpen(null)}
    >
      <div
        className={cn(
          "mx-auto flex max-w-site items-center justify-between gap-8 px-gutter transition-[height] duration-300",
          scrolled ? "h-16" : "h-header",
        )}
      >
        <Link href="/" className="flex h-9 items-center text-ink" aria-label="SKYMIG home">
          <Logo className="h-full" />
        </Link>

        <nav aria-label={ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              const itemClass = cn(
                "relative inline-flex h-10 items-center gap-1 rounded-sm px-3.5 text-small font-semibold transition-colors",
                active ? "text-ink" : "text-muted hover:text-ink",
              );
              if (item.kind === "link") {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={itemClass}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const kind = item.kind;
              const expanded = open === kind;
              return (
                <li key={item.href} onMouseEnter={() => hoverOpen(kind)}>
                  <button
                    ref={(el) => {
                      triggerRefs.current[kind] = el;
                    }}
                    type="button"
                    className={cn(itemClass, expanded && "text-ink")}
                    aria-expanded={expanded}
                    aria-controls={`menu-${kind}`}
                    onClick={() => setOpen(expanded ? null : kind)}
                    onKeyDown={(e) => onTriggerKey(e, kind)}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className={cn(
                        "size-3.5 transition-transform duration-300",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href={primaryCta.href} variant="accent">
              {primaryCta.label}
            </ButtonLink>
          </span>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md lg:hidden"
            aria-label={ui.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </button>
        </div>
      </div>

      {(["services", "about", "offices"] as const).map((kind) => (
        <MegaMenuPanel
          key={kind}
          kind={kind}
          data={data}
          open={open === kind}
          onMouseEnter={() => hoverOpen(kind)}
          onNavigate={close}
        />
      ))}

      <MobileMenu data={data} open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </div>
  );
}
