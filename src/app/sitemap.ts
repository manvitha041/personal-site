import type { MetadataRoute } from "next";
import { SITE_URL, SLUGS, pathFor } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", ...SLUGS.map((s) => `/${s}`)];
  return paths.flatMap((p) => [
    { url: SITE_URL + pathFor("en", p) },
    { url: SITE_URL + pathFor("de", p) },
  ]);
}
