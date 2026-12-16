/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
"use client";

import Link from "next/link";
import { useState } from "react";
import { UI } from "@/content/content";
import { pathFor, type Lang } from "@/content/site";
import { LanguageSwitch } from "./LanguageSwitch";

type Current = "projects" | "about";

/** Old-site navigation: inline links on desktop, a menu button and overlay on small screens. */
export function Nav({ lang, current, twinHref }: { lang: Lang; current: Current; twinHref?: string }) {
  const t = UI[lang];
  const [open, setOpen] = useState(false);
  const home = pathFor(lang, "/");
  const links = (
    <>
      <Link href={`${home}#work`} className={`navigation-item${current === "projects" ? " current" : ""}`} title={t.navTitles.projects} onClick={() => setOpen(false)}>
        {t.nav.projects}
      </Link>
      <Link href={pathFor(lang, "/about")} className={`navigation-item${current === "about" ? " current" : ""}`} title={t.navTitles.about} onClick={() => setOpen(false)}>
        {t.nav.about}
      </Link>
      <Link href={`${home}#Contact`} className="navigation-item" onClick={() => setOpen(false)}>
        {t.nav.contact}
      </Link>
      {twinHref && <LanguageSwitch lang={lang} twinHref={twinHref} className="navigation-item" />}
    </>
  );
  return (
    <header className="navigation">
      <Link href={home} className="logo-hyperlink" aria-label="Manvitha Konkimalla - Portfolio">
        <img src="/assets/logo.webp" width={88} height={36} className="logo" alt={t.logoAlt} />
      </Link>
      <div className="navigation-items">
        <div className="navigation-wrap">
          <nav className="navigation-menu" aria-label="Main">{links}</nav>
          <button type="button" className="menu-button" aria-label={t.menu} aria-expanded={open} aria-controls="nav-overlay" onClick={() => setOpen((o) => !o)}>
            <img src="/assets/menu-icon.png" width={22} height={22} alt="" className="menu-icon" />
          </button>
        </div>
      </div>
      <nav id="nav-overlay" className={`nav-overlay${open ? " open" : ""}`} aria-label="Main (mobile)">{links}</nav>
    </header>
  );
}
