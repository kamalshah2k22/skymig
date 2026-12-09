/** Replaces {key} tokens in content copy with values, e.g. derived counts. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

/** Number with thousands separators, e.g. 9000 -> "9,000". */
export const formatNumber = (n: number) => new Intl.NumberFormat("en-GB").format(n);

/** Monogram initials from a name: "Name Surname" -> "NS". */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
