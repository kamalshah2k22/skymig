import type { Metadata } from "next";
import { site } from "@/config/site";

/**
 * Builds page metadata with a canonical URL and matching Open Graph and Twitter fields.
 * Usage: export const metadata = pageMetadata({ title: "Offices", description: "...", path: "/offices" });
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return {
    title: title ? title : { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [
        image
          ? { url: image }
          : {
              url: "/opengraph-image",
              width: 1200,
              height: 630,
              alt: `${site.name}: ${site.tagline}`,
            },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image ?? "/opengraph-image"],
    },
  };
}
