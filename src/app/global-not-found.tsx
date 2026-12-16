import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { UI } from "@/content/content";

export const metadata: Metadata = { title: `${UI.en.notFoundTitle} – ${UI.en.siteTitle}` };

/** 404 for every unmatched URL (there is no single root layout, so Next's global-not-found is used). English only. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="body-2">
        <Shell lang="en" path="/" noTwin current="projects">
          <main className="notfound">
            <div>
              <div className="hero-kicker">404</div>
              <h1 className="heading-jumbo">{UI.en.notFoundTitle}</h1>
              <p>{UI.en.notFoundText}</p>
              <Link href="/" className="button">{UI.en.notFoundHome}</Link>
            </div>
          </main>
        </Shell>
      </body>
    </html>
  );
}
