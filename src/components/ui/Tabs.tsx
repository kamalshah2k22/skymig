"use client";

import { useId, useRef } from "react";
import { cn } from "@/lib/cn";

export type TabItem = { id: string; label: React.ReactNode };

/**
 * Accessible tab list (WAI-ARIA tabs, automatic activation).
 * Controlled: the parent owns `value` and renders the panel with tabPanelProps().
 * Left/Right/Home/End move and activate. A sliding underline marks the active tab.
 */
export function Tabs({
  items,
  value,
  onChange,
  label,
  idBase,
  className,
}: {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  idBase?: string;
  className?: string;
}) {
  const auto = useId();
  const base = idBase ?? auto;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    const next =
      e.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    const item = items[next];
    if (!item) return;
    onChange(item.id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        "-mx-gutter flex [scrollbar-width:none] gap-6 overflow-x-auto border-b border-line px-gutter md:mx-0 md:px-0 [.tone-dark_&]:border-line-dark",
        className,
      )}
    >
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`${base}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative flex shrink-0 items-center gap-2 py-4 text-small font-semibold whitespace-nowrap transition-colors",
              "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:bg-sky after:transition-transform after:duration-300 [.tone-dark_&]:after:bg-sky-light",
              selected
                ? "text-ink after:scale-x-100 [.tone-dark_&]:text-white"
                : "text-muted after:scale-x-0 hover:text-ink [.tone-dark_&]:text-muted-dark [.tone-dark_&]:hover:text-white",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/** Props for the panel element associated with a Tabs instance. */
export function tabPanelProps(idBase: string, value: string) {
  return {
    role: "tabpanel" as const,
    id: `${idBase}-panel`,
    "aria-labelledby": `${idBase}-tab-${value}`,
    tabIndex: 0,
  };
}
