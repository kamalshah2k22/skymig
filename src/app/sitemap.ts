import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { categoryHref, getAllOfferings, getCategories, getOffices, officeHref } from "@/lib/data";

/** Every public route, derived from content so new services and offices appear automatically. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, offerings, offices] = await Promise.all([
    getCategories(),
    getAllOfferings(),
    getOffices(),
  ]);
  const abs = (path: string) => new URL(path, siteUrl).toString();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: abs(path),
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...categories.map((c) => page(categoryHref(c.slug), 0.8)),
    ...offerings.map((o) => page(o.href, 0.7)),
    page("/about", 0.6),
    page("/contact", 0.8),
    page("/offices", 0.7),
    ...offices.map((o) => page(officeHref(o.slug), 0.6)),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
