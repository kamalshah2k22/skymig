"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Sticky in-page navigation. Highlights the section currently in view
 * (aria-current="location") and works as plain anchor links without JS.
 * The active section is the last one whose top has passed 35% of the viewport.
 */
export function AboutNav({
  items,
  label,
}: {
  items: ReadonlyArray<{ id: string; label: string }>;
  label: string;
}) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) current = i.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav
      aria-label={label}
      className="sticky top-16 z-30 border-y border-line bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-site px-gutter">
        <ul className="-mx-3 flex [scrollbar-width:none] gap-1 overflow-x-auto py-2">
          {items.map((i) => (
            <li key={i.id} className="shrink-0">
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-sm px-3 text-small font-semibold transition-colors",
                  active === i.id
                    ? "text-ink underline decoration-sky decoration-2 underline-offset-[0.6em]"
                    : "text-muted hover:text-ink",
                )}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
