/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
import { UI } from "@/content/content";
import { CONTACT_EMAIL, otherLang, pathFor, type Lang } from "@/content/site";
import { Nav } from "./Nav";

const LINKEDIN = "https://www.linkedin.com/in/manvitha-k/";

/** Shared preloader, navigation and footer. `path` is the language-neutral path, e.g. "/about". */
export function Shell({
  lang, path, children, current, noTwin,
}: { lang: Lang; path: string; children: React.ReactNode; current?: "projects" | "about"; noTwin?: boolean }) {
  const t = UI[lang];
  const twin = noTwin ? undefined : pathFor(otherLang(lang), path);
  return (
    <>
      <div id="preloader" aria-hidden="true">
        <div className="pl-inner">
          <span className="pl-tag">Portfolio · Berlin</span>
          <span className="pl-name"><span>Manvitha</span><i className="pl-dot" /></span>
          <span className="pl-role">Product Manager</span>
          <span className="pl-bar"><b /></span>
        </div>
      </div>
      <Nav lang={lang} current={current ?? (path === "/about" ? "about" : "projects")} twinHref={twin} />
      {children}
      <footer className="footer-wrap">
        <span className="footer-item">{t.footerRights} {new Date().getFullYear()}</span>
        <div className="footer-social">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label={t.social.linkedin}><img src="/assets/linkedin.png" alt="" width={22} height={22} /></a>
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label={t.social.email}><img src="/assets/email.png" alt="" width={22} height={22} /></a>
        </div>
      </footer>
    </>
  );
}
