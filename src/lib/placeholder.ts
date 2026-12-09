import type { Meta } from "@/schemas/common";

/**
 * Spread onto an element that renders placeholder content:
 *   <p {...ph(record.meta)}>...</p>
 * Markers only show when NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS=true (see globals.css).
 */
export function ph(meta: Meta | undefined): { "data-placeholder"?: string } {
  return meta?.placeholder ? { "data-placeholder": meta.note ?? "placeholder" } : {};
}

/** True when a record carries real, owner-confirmed data. */
export const isReal = (meta: Meta | undefined) => !!meta && !meta.placeholder;
