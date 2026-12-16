import type { Metadata } from "next";
import { UI } from "./content";
import { pathFor, SITE_URL, type Lang } from "./site";

/** Social-share image per page, from the Old site. */
function shareImage(path: string): string {
  return `/assets/og/${path === "/" ? "home" : path.slice(1)}.jpg`;
}

/** Metadata with hreflang alternates linking each English/German pair, icons and the social-share image. */
export function pageMetadata(lang: Lang, path: string, title?: string): Metadata {
  const fullTitle = title ? `${title} – ${UI[lang].siteTitle}` : UI[lang].siteTitle;
  const image = { url: shareImage(path), width: 1200, height: 630, alt: UI[lang].siteTitle };
  return {
    title: fullTitle,
    description: UI[lang].siteDescription,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: pathFor(lang, path),
      languages: { en: pathFor("en", path), de: pathFor("de", path), "x-default": pathFor("en", path) },
    },
    authors: [{ name: "Manvitha Konkimalla" }],
    icons: {
      icon: [
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    openGraph: {
      type: "website",
      siteName: "Manvitha Konkimalla",
      title: fullTitle,
      description: UI[lang].siteDescription,
      locale: lang === "en" ? "en_US" : "de_DE",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: UI[lang].siteDescription, images: [image.url] },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}
