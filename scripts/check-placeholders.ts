/**
 * Lists every remaining placeholder, grouped by page.
 *
 *   npm run check:placeholders            full report, exit 0
 *   STRICT_PLACEHOLDERS=true npm run ...  exit 1 while any placeholder remains
 *   --summary                             counts only (used by prebuild)
 *
 * Production deploys can be blocked by setting STRICT_PLACEHOLDERS=true in the
 * production environment: prebuild runs this script and the build stops.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import { content } from "../src/content";
import type { Meta } from "../src/schemas/common";
import { homeCopy } from "../src/content/copy/home";
import { servicesCopy } from "../src/content/copy/services";
import { contactCopy } from "../src/content/copy/contact";
import { aboutCopy } from "../src/content/copy/about";
import { privacy, terms } from "../src/content/legal";

type Entry = { file: string; record: string; fields?: string[]; note?: string; pages: string[] };

const entries: Entry[] = [];
const ALL = "All pages (header, footer)";

function add(meta: Meta | undefined, file: string, record: string, pages: string[]) {
  if (meta?.placeholder)
    entries.push({ file, record, fields: meta.fields, note: meta.note, pages });
}

const offeringPage = (c: string, d: string) => `/services/${c}/${d}`;

add(content.site.meta, "src/config/site.ts", "site", [ALL, "/contact"]);
add(content.site.disclaimer.meta, "src/config/site.ts", "disclaimer", [ALL, "Service pages"]);
content.site.socials.forEach((s) =>
  add(s.meta, "src/config/site.ts", `socials.${s.network}`, [ALL]),
);
content.site.registrations.forEach((r, i) =>
  add(r.meta, "src/config/site.ts", `registrations[${i}] (hidden until real)`, [ALL]),
);

for (const d of content.destinations) {
  const pages = [
    "/",
    "/services",
    ...content.offerings
      .filter((o) => o.destination === d.slug)
      .map((o) => offeringPage(o.category, d.slug)),
  ];
  add(d.meta, "src/content/destinations.ts", d.slug, pages);
  add(d.note?.meta, "src/content/destinations.ts", `${d.slug}.note`, pages.slice(2));
}
for (const c of content.categories) {
  add(c.meta, "src/content/categories.ts", c.slug, ["/", "/services", `/services/${c.slug}`]);
}
for (const o of content.offerings) {
  add(o.meta, "src/content/offerings.ts", `${o.category}/${o.destination}`, [
    offeringPage(o.category, o.destination),
  ]);
}
for (const o of content.offices) {
  add(o.meta, "src/content/offices.ts", o.slug, [
    "/",
    "/offices",
    `/offices/${o.slug}`,
    "/contact",
    ALL,
  ]);
}
content.leadership.forEach((p) =>
  add(p.meta, "src/content/leadership.ts", p.slug, ["/", "/about"]),
);
content.timeline.forEach((m) => add(m.meta, "src/content/timeline.ts", String(m.year), ["/about"]));
content.values.forEach((v) => add(v.meta, "src/content/values.ts", v.title, ["/about"]));
content.manualStats.forEach((s) => add(s.meta, "src/content/stats.ts", s.key, ["/"]));

// Page copy that needs owner or legal sign-off.
for (const [key, section] of Object.entries(homeCopy)) {
  if (section && typeof section === "object" && "meta" in section)
    add(section.meta as Meta, "src/content/copy/home.ts", key, ["/"]);
}
add(servicesCopy.index.placeholderMeta, "src/content/copy/services.ts", "index", ["/services"]);
add(contactCopy.placeholderMeta, "src/content/copy/contact.ts", "contact", ["/contact"]);
add(aboutCopy.story.meta, "src/content/copy/about.ts", "story", ["/about"]);
add(aboutCopy.mission.meta, "src/content/copy/about.ts", "mission", ["/about"]);
add(privacy.meta, "src/content/legal.ts", "privacy (requires legal review)", ["/privacy"]);
add(terms.meta, "src/content/legal.ts", "terms (requires legal review)", ["/terms"]);

const scopePage = (s: string) => {
  if (s === "home") return "/";
  if (s.startsWith("category:")) return `/services/${s.slice(9)}`;
  if (s.startsWith("offering:")) return `/services/${s.slice(9)}`;
  return `/${s}`;
};
content.faqs.forEach((f) => add(f.meta, "src/content/faqs.ts", f.id, f.scopes.map(scopePage)));

for (const [key, img] of Object.entries(content.images)) {
  const onDisk = existsSync(path.join(process.cwd(), "public", "images", img.file));
  if (!img.source || !onDisk) {
    entries.push({
      file: "src/content/images.ts",
      record: key,
      note: !onDisk
        ? `Image file missing: public/images/${img.file}. ${img.brief}`
        : "Source details missing.",
      pages: ["Imagery"],
    });
  }
}

const strict = process.env.STRICT_PLACEHOLDERS === "true";
const summaryOnly = process.argv.includes("--summary");

if (entries.length === 0) {
  console.log("No placeholders remain.");
  process.exit(0);
}

const byPage = new Map<string, Entry[]>();
for (const e of entries) for (const p of e.pages) byPage.set(p, [...(byPage.get(p) ?? []), e]);

if (summaryOnly) {
  console.log(
    `Placeholders: ${entries.length} records across ${byPage.size} pages. Run npm run check:placeholders for details.`,
  );
} else {
  const pages = [...byPage.keys()].sort((a, b) =>
    a === ALL ? -1 : b === ALL ? 1 : a.localeCompare(b),
  );
  for (const page of pages) {
    console.log(`\n${page}`);
    for (const e of byPage.get(page)!) {
      const fields = e.fields?.length ? ` [${e.fields.join(", ")}]` : "";
      console.log(`  ${e.file} :: ${e.record}${fields}${e.note ? `\n      ${e.note}` : ""}`);
    }
  }
  console.log(`\nTotal: ${entries.length} placeholder records.`);
}

if (strict) {
  console.error("STRICT_PLACEHOLDERS=true: failing because placeholders remain.");
  process.exit(1);
}
