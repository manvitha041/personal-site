# Manvitha Konkimalla: Product Designer portfolio

Static site (no build step needed to preview). Positioned as **Product Designer / UI/UX Designer** (also open to Product Owner roles), Berlin.
Source for content: `/Users/hem/Downloads/Manvitha.konkimalla_resume.pdf`.

**Do not touch** `../manvitha website_product manager/`. It is a separate Product Manager variant the user wants left alone (index.html 18,241 bytes, css/futuristic.css 17,942 bytes).

## How to preview
```
cd "/Users/hem/Downloads/Personal/manvitha website_product designer"
python3 -m http.server 8765
```
Open http://127.0.0.1:8765/index.html (also about, inprop, geofree, ckob `.html`).

## Status (as of 2026-12-03)
Done:
- Downloaded the live site (manvitha-konkimalla.com): index, about, inprop, geofree, ckob + assets, dist/.
- `index.html`: new designer homepage (hero + glance card, keyword marquee, case-study cards with role/skill chips, "what I bring" bento, 4-step process, experience timeline, skills/tools/certs/languages, contact block + form).
- `about.html`: rewritten for design positioning, keeps the user's own story.
- `inprop.html`, `geofree.html`, `ckob.html`: restyled to the new theme (new nav/footer, type, cards, lime heading highlights, stat tiles). Content text unchanged.
- Added `Manvitha-Konkimalla-Resume.pdf` (live site returned 404 for it).
- Checked: no missing local files; PM folder untouched.

- 2026-12-05 SEO pass: canonical/OG/Twitter/JSON-LD on all pages, one H1 per page (case studies use a visually hidden H1), OG images in `assets/og/` (generated placeholders), sitemap with all 5 URLs (clean URLs, matching the live host), robots.txt fixed, `assets/ckob/` -> `assets/CKOB/` case fix.

## Files that matter
- `css/designer.css`: theme tokens + home/about styles (warm off-white, violet accent `#5b3df5`, lime `#d6f55c`; fonts Bricolage Grotesque / Inter / Instrument Serif via Google Fonts).
- `css/case-study.css`: overrides for case-study pages, loaded after `dist/geofree.css`.
- `dist/*` is compiled output from the original site. Don't edit it; override in the css/ files.

## Known limits / open items
- Hero titles on case-study pages ("Geofree", "CREATIVE KIDS OF BERLIN") are baked into hero images (serif). Only re-exporting the images changes that.
- Case-study text itself is original wording; could add outcomes/metrics.
- Contact form uses `method="get"` (from the live export), so it may not deliver messages; needs a real handler (e.g. Netlify Forms).
- Only the résumé's 40% metric is used. Don't invent other numbers. "Product Owner" and "Design Systems" copy goes slightly beyond the résumé; user should trim anything they can't back up.
- No dark mode. Not deployed. `sitemap.xml`/`robots.txt` are the downloaded live copies.
- Mobile was checked on home and InProp only (via narrow iframe). Window resize doesn't work in the Chrome tool; use an iframe with `transform: scale()` to view desktop width.

## Ideas for next session
Dark mode; add outcomes/metrics to case studies; fix the form; re-export hero images; deploy.
