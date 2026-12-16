export type Lang = "en" | "de";

export const SITE_URL = "https://manvitha-konkimalla.com";
export const CONTACT_EMAIL = "manvitha.konkimalla@gmail.com";

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "de" : "en";
}

/** ADR 0002: English at the root, German under /de. */
export function pathFor(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/de" : `/de${path}`;
}

export const SLUGS = ["inprop", "geofree", "ckob"] as const;
export type Slug = (typeof SLUGS)[number];
