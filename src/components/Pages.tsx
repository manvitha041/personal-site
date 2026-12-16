/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
import Link from "next/link";
import { CASE_STUDIES, UI, type CaseStudy } from "@/content/content";
import { pathFor, type Lang, type Slug } from "@/content/site";
import { CaseBlocks } from "./CaseBlocks";
import { ContactForm } from "./ContactForm";
import { Particles } from "./Particles";
import { Shell } from "./Shell";
import { ZoomLayer } from "./ZoomLayer";

const TILES: Record<Slug, { src: string; position?: string }> = {
  inprop: { src: "/assets/inprop/16sCvVab8QK3lJX6.webp" },
  geofree: { src: "/assets/geofree/tile.webp" },
  ckob: { src: "/assets/CKOB/tile.webp", position: "50% 80%" },
};

export function HomePage({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const marquee = [...t.marquee, ...t.marquee];
  return (
    <Shell lang={lang} path="/">
      <main>
        <section className="section hero">
          <div id="particles"><Particles /></div>
          <div className="container">
            <div className="intro-wrap">
              <img src="/assets/DSC07759.JPG" alt={t.portraitAlt} width={150} height={150} className="portrait" />
              <div className="hero-kicker">{t.heroKicker}</div>
              <div className="heading-jumbo home">
                {t.heroGreeting} <strong className="gradient-text title-text">{t.heroName}</strong>
              </div>
              <h1 className="name-text">{t.homeIntro}</h1>
              <p className="status-pill">{t.status}</p>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">{marquee.map((m, i) => <span key={i}>{m}</span>)}</div>
        </div>

        <section className="section" id="how">
          <div className="container wide">
            <div className="section-label"><b>01</b> {"//"} {t.howLabel}</div>
            <h2 className="section-title">{t.howTitle}</h2>
            <div className="pipeline">
              {t.how.map((s) => (
                <div className="pipeline-step" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container wide">
            <div className="section-label"><b>02</b> {"//"} {t.workLabel}</div>
            <h2 className="section-title">{t.workTitle}</h2>
            <div className="works-grid">
              {CASE_STUDIES.map((c) => {
                const href = pathFor(lang, `/${c.slug}`);
                const tile = TILES[c.slug];
                return (
                  <div key={c.slug}>
                    <Link href={href} aria-label={c.title} className="work-image" style={{ backgroundImage: `url(${tile.src})`, backgroundPosition: tile.position }}>
                      <h2 className="title title-text">{c.title}</h2>
                    </Link>
                    <div className="work-description">
                      <Link href={href} aria-label={c.title} className="project-name-link">{t.cards[c.slug].headline}</Link>
                      <div className="paragraph-light">{t.cards[c.slug].tags}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="Contact" className="section">
          <div className="container wide">
            <div className="section-label"><b>03</b> {"//"} {t.contactLabel}</div>
            <div className="contact">
              <div className="contact-headline"><h3>{t.contactHeadline[0]}<br />{t.contactHeadline[1]}</h3></div>
              <ContactForm lang={lang} />
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}

export function AboutPage({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <Shell lang={lang} path="/about">
      <main>
        <section className="section hero">
          <div id="particles"><Particles /></div>
          <div className="container">
            <div className="intro-wrap">
              <h1 className="heading-jumbo home" style={{ fontWeight: 700 }}>{t.aboutIntro}</h1>
              <div className="career-path" aria-label="Career path">
                {t.careerPath.map((c, i) => <span key={c} className={i === t.careerPath.length - 1 ? "now" : undefined}>{c}</span>)}
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="about-grid">
              <div className="about-photo" role="img" aria-label={t.portraitAlt} style={{ backgroundImage: "url(/assets/DSC07759.JPG)" }} />
              <div className="about-text">
                {t.aboutBody.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-heading-wrap"><h3>{t.skillsHeading}</h3></div>
            <div className="skills">
              <div>
                <h5>{t.skillsTitle}</h5>
                <ul>{t.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
              <div>
                <h5>{t.toolsTitle}</h5>
                <ul>{t.tools.map((s) => <li key={s}>{s}</li>)}</ul>
                <h5>{t.languagesTitle}</h5>
                <ul>{t.languages.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}

export function CaseStudyPage({ lang, study }: { lang: Lang; study: CaseStudy }) {
  return (
    <Shell lang={lang} path={`/${study.slug}`}>
      <CaseBlocks lang={lang} study={study} />
      <ZoomLayer />
    </Shell>
  );
}
