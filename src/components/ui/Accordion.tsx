"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export type AccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
  placeholder?: string;
};

/**
 * Accessible accordion (WAI-ARIA disclosure pattern). Each header is a button
 * with aria-expanded and aria-controls; Up/Down/Home/End move between headers.
 * Multiple panels may be open at once.
 */
export function Accordion({
  items,
  headingLevel = 3,
}: {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const baseId = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const H = `h${headingLevel}` as const;

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    const target =
      e.key === "ArrowDown"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowUp"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (target === null) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className="border-t border-line [.tone-dark_&]:border-line-dark">
      {items.map((item, index) => {
        const isOpen = open.has(item.id);
        const headerId = `${baseId}-h-${index}`;
        const panelId = `${baseId}-p-${index}`;
        return (
          <div
            key={item.id}
            className="border-b border-line [.tone-dark_&]:border-line-dark"
            {...(item.placeholder ? { "data-placeholder": item.placeholder } : {})}
          >
            <H className="font-sans text-body font-semibold">
              <button
                ref={(el) => {
                  buttons.current[index] = el;
                }}
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left text-[1.0625rem] leading-snug md:py-6"
              >
                <span>{item.title}</span>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn(
                    "mt-0.5 size-5 shrink-0 transition-transform duration-300 ease-(--ease-out-soft)",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-(--ease-out-soft) motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <div className="max-w-prose pr-10 pb-6 text-muted [.tone-dark_&]:text-muted-dark">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
