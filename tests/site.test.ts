import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, inject } from "vitest";
import { CONTACT_EMAIL, SITE_URL } from "../src/content/site";

const outDir = inject("outDir");

const NEUTRAL_PATHS = ["/", "/about", "/inprop", "/geofree", "/ckob"];
const CASE_PATHS = ["/inprop", "/geofree", "/ckob"];

const enUrl = (p: string) => p;
/** Next omits the trailing slash on the root URL in metadata links. */
const abs = (url: string) => SITE_URL + (url === "/" ? "" : url);
const deUrl = (p: string) => (p === "/" ? "/de" : `/de${p}`);

function htmlFile(url: string): string {
  const rel = url === "/" ? "index" : url.slice(1);
  return path.join(outDir, `${rel}.html`);
}
const read = (url: string) => readFileSync(htmlFile(url), "utf8");

/** Returns the value of an attribute on the first tag matching `tagPattern`. */
function attrOf(html: string, tagPattern: RegExp, attr: string): string | undefined {
  const tag = html.match(tagPattern)?.[0];
  return tag?.match(new RegExp(`${attr}="([^"]*)"`, "i"))?.[1];
}

const allPages = NEUTRAL_PATHS.flatMap((p) => [
  { lang: "en" as const, path: p, url: enUrl(p), twin: deUrl(p) },
  { lang: "de" as const, path: p, url: deUrl(p), twin: enUrl(p) },
]);

describe.each(allPages)("$lang page $url", ({ lang, url, twin, path: neutral }) => {
  it("exists in the export", () => {
    expect(existsSync(htmlFile(url))).toBe(true);
  });

  it("declares hreflang alternates and a canonical URL", () => {
    const html = read(url);
    const en = enUrl(neutral);
    const de = deUrl(neutral);
    const alt = (hl: string) =>
      attrOf(html, new RegExp(`<link[^>]*hrefLang="${hl}"[^>]*>`, "i"), "href");
    expect(alt("en")).toBe(abs(en));
    expect(alt("de")).toBe(abs(de));
    expect(alt("x-default")).toBe(abs(en));
    expect(attrOf(html, /<link[^>]*rel="canonical"[^>]*>/i, "href")).toBe(abs(url));
  });

  it("has a Language choice link to its twin in the other language", () => {
    const other = lang === "en" ? "de" : "en";
    const html = read(url);
    const href = attrOf(html, new RegExp(`<a[^>]*hrefLang="${other}"[^>]*>`, "i"), "href");
    expect(href).toBe(twin);
  });

  it("contains no placeholder markers", () => {
    const html = read(url);
    for (const marker of ["Placeholder", "Platzhalter", "example.com"]) {
      expect(html).not.toContain(marker);
    }
  });
});

describe("sitemap", () => {
  it("lists all ten pages", () => {
    const xml = readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expected = allPages.map((p) => SITE_URL + p.url);
    expect(locs.sort()).toEqual(expected.sort());
  });
});

describe("sitemap placeholders", () => {
  it("contains no placeholder markers", () => {
    const xml = readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
    expect(xml).not.toContain("example.com");
  });
});

describe("Contact action", () => {
  it.each([enUrl("/"), deUrl("/")])("home page %s has a mailto link to the contact email", (url) => {
    expect(read(url)).toContain(`href="mailto:${CONTACT_EMAIL}"`);
  });
});

describe("German Case study pages", () => {
  // "Problem" is identical in English, so it cannot prove the German labels.
  const labels = ["Zielgruppe", "Belege", "Kernerkenntnisse", "Entscheidungen", "Ergebnis"];
  const notice = "Der Rest dieser Case Study ist auf Englisch verfügbar.";

  it.each(CASE_PATHS)("%s shows German snapshot labels and the English-only notice", (p) => {
    const html = read(deUrl(p));
    for (const l of labels) expect(html).toContain(`>${l}<`);
    expect(html).toContain(notice);
  });

  it.each(CASE_PATHS)("English %s has no English-only notice", (p) => {
    expect(read(enUrl(p))).not.toContain(notice);
  });
});
