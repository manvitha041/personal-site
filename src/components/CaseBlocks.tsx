/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
import { CASE_STUDIES, UI, type CaseStudy } from "@/content/content";
import { BLOCKS, type Block, type Img } from "@/content/case-blocks";
import { BLOCKS_DE } from "@/content/case-blocks.de";
import { CONTACT_EMAIL, type Lang } from "@/content/site";
import { Carousel } from "./Carousel";

const Html = ({ html, className }: { html: string; className?: string }) => (
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

function Pic({ i, lazy = true }: { i: Img; lazy?: boolean }) {
  return <img src={i.src} alt={i.alt} width={i.w} height={i.h} loading={lazy ? "lazy" : undefined} data-zoom="" />;
}

function Snapshot({ lang, study, block, translated }: { lang: Lang; study: CaseStudy; block: Extract<Block, { t: "snapshot" }>; translated: boolean }) {
  const t = UI[lang];
  const main = block.cards.slice(0, 6);
  const extra = block.cards.slice(6);
  const snap = study.snapshot[lang];
  const keys = Object.keys(t.snapshotLabels) as (keyof typeof t.snapshotLabels)[];
  return (
    <>
      <div id="pm-snapshot" className="ufo-sec pm-snapshot">
        <div className="ufo-grid">
          <div className="pm-title">{`// ${t.snapshotTitle.toLowerCase()}`}</div>
          <h1 lang={translated ? lang : "en"}>{block.headline}</h1>
          <div className="pm-grid">
            {lang === "en" || translated
              ? main.map((c) => <div key={c.title} className={c.cls} dangerouslySetInnerHTML={{ __html: c.html }} />)
              : keys.map((k) => (
                  <div key={k} className="pm-card">
                    <h5>{t.snapshotLabels[k]}</h5>
                    <p>{snap[k]}</p>
                  </div>
                ))}
            {(lang === "en" || translated) && extra.map((c) => <div key={c.title} className={c.cls} dangerouslySetInnerHTML={{ __html: c.html }} />)}
          </div>
        </div>
      </div>
      {lang === "de" && !translated && (
        <>
          <p role="note" lang="de" className="en-only-note">{UI.de.englishOnlyBanner}</p>
          {extra.length > 0 && (
            <div className="ufo-sec pm-snapshot" lang="en">
              <div className="ufo-grid">
                <div className="pm-grid">
                  {extra.map((c) => <div key={c.title} className={c.cls} dangerouslySetInnerHTML={{ __html: c.html }} />)}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}

function renderBlock(b: Block, n: number, lang: Lang, study: CaseStudy, translated: boolean) {
  switch (b.t) {
    case "hero":
      return <div key={n} className="ufo-sec ufo-sec--header-main" role="img" aria-label={`${study.title}`}><div className="ufo-sec--bg" style={{ backgroundImage: `url(${b.src})` }} /></div>;
    case "meta":
      return (
        <div key={n} className="ufo-sec"><div className="ufo-grid"><div className={`ufo-cols c${Math.min(b.items.length, 4)}`}>
          {b.items.map((i) => (
            <div className="col" key={i.label}><h4>{i.label}</h4><Html html={i.value} /></div>
          ))}
        </div></div></div>
      );
    case "intro":
      return <div key={n} className="ufo-sec intro-text"><div className="ufo-grid"><div className="align-left wide-col"><Html html={b.html} /></div></div></div>;
    case "snapshot":
      return <Snapshot key={n} lang={lang} study={study} block={b} translated={translated} />;
    case "title":
      return <div key={n} id={b.id} className="ufo-sec"><div className="ufo-grid"><h2 className="ufo-title h1">{b.text}</h2></div></div>;
    case "steps":
      return (
        <nav key={n} className="steps-bar" aria-label={lang === "de" ? "Designprozess" : "Design process"}>
          <ol>{b.items.map((s, i) => <li key={s.id}><a href={`#${s.id}`}><span className="n">{i + 1}</span>{s.name}</a></li>)}</ol>
        </nav>
      );
    case "text":
      return <div key={n} className="ufo-sec"><div className="ufo-grid"><Html className="text-container align-left" html={b.html} /></div></div>;
    case "image":
      return (
        <div key={n} className="ufo-sec"><div className="ufo-grid"><figure className="media-wide media-img">
          <Pic i={b} />{b.caption && <figcaption>{b.caption}</figcaption>}
        </figure></div></div>
      );
    case "gallery":
      return <div key={n} className="ufo-sec"><div className="ufo-grid"><div className="media-wide wide-col"><Carousel images={b.images} /></div></div></div>;
    case "textMedia":
      return (
        <div key={n} className={`ufo-sec${b.mediaFirst ? " tm-media-first" : ""}`}><div className="ufo-grid">
          {b.mediaFirst && <div className="tm-media media-img"><Pic i={b.image} /></div>}
          <Html className="tm-text text-container" html={b.html} />
          {!b.mediaFirst && <div className="tm-media media-img"><Pic i={b.image} /></div>}
        </div></div>
      );
    case "stats":
      return (
        <div key={n} className="ufo-sec"><div className="ufo-grid"><div className="stats wide-col">
          {b.items.map((s) => <div className="stat" key={s.label}><div className="num">{s.n}</div><h4>{s.label}</h4></div>)}
        </div></div></div>
      );
    case "video":
      return (
        <div key={n} className="ufo-sec"><div className="ufo-grid"><div className="wide-col"><div className="embed">
          <iframe src={b.src} title={`${study.title} prototype demo`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" />
        </div></div></div></div>
      );
    case "videos":
      return (
        <div key={n} className="ufo-sec"><div className="ufo-grid"><div className="videos wide-col">
          {b.items.map((v) => (
            <div key={v.src}>
              <h4>{v.title}</h4>
              <iframe src={v.src} width={v.w} height={v.h} title={`${study.title}: ${v.title}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" />
            </div>
          ))}
        </div></div></div>
      );
  }
}

/** Renders the Case study blocks in order; everything after the snapshot is English-only (ADR 0002). */
export function CaseBlocks({ lang, study }: { lang: Lang; study: CaseStudy }) {
  const translatedBlocks = lang === "de" ? BLOCKS_DE[study.slug] : undefined;
  const translated = !!translatedBlocks;
  const blocks = translatedBlocks ?? BLOCKS[study.slug];
  const t = UI[lang];
  const nodes = blocks.map((b, n) => {
    const node = renderBlock(b, n, lang, study, translated);
    // Translated chrome stays in German; untranslated stories are English.
    return translated || b.t === "hero" || b.t === "snapshot" ? node : (
      <div key={n} lang="en" style={{ display: "contents" }}>{node}</div>
    );
  });
  return (
    <main className="case">
      {nodes}
      <div className="ufo-sec"><div className="ufo-grid"><div className="cta wide-col">
        <h3>{t.collab}</h3>
        <h4><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></h4>
      </div></div></div>
    </main>
  );
}

export const STUDY_BY_SLUG = Object.fromEntries(CASE_STUDIES.map((c) => [c.slug, c]));
