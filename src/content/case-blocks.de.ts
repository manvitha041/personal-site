/* eslint-disable @typescript-eslint/no-explicit-any -- patches address blocks by index and are merged over typed English blocks */
// German bodies for the case studies. Images, ids and video sources are shared with the English blocks (ADR 0002: a case study listed here is fully German on /de;
// any other keeps the English-only banner).
import { BLOCKS, type Block } from "./case-blocks";

const en = BLOCKS.inprop;
const at = <T extends Block["t"]>(i: number, t: T) => {
  const b = en[i];
  if (b.t !== t) throw new Error(`InProp block ${i} is "${b.t}", expected "${t}"`);
  return b as Extract<Block, { t: T }>;
};

const gallery = at(6, "image");
const logo = at(8, "textMedia");
const style = at(9, "textMedia");
const landing = at(11, "image");

type Patch = Record<number, (b: any) => Record<string, unknown>>;
/** English blocks with the listed indices overridden; images, ids and video sources stay shared. */
const localize = (slug: keyof typeof BLOCKS, patch: Patch): Block[] =>
  BLOCKS[slug].map((b, i) => (patch[i] ? ({ ...b, ...patch[i](b) } as Block) : b));
const alts = (b: { images: { alt: string }[] }, name: string) => ({
  images: b.images.map((im, i) => ({ ...im, alt: `${name} (${i + 1} von ${b.images.length})` })),
});
const card = (title: string, html: string, cls = "pm-card") => ({ title, html, cls });
const text = (html: string) => () => ({ html });
const img = (alt: string, caption?: string) => () => (caption === undefined ? { alt } : { alt, caption });
const media = (html: string, alt: string) => (b: any) => ({ html, image: { ...b.image, alt } });

export const BLOCKS_DE: Partial<Record<keyof typeof BLOCKS, Block[]>> = {
  inprop: [
    at(0, "hero"),
    {
      t: "meta",
      items: [
        { label: "Meine Rolle", value: "Founding Product Lead · Design &amp; Strategie" },
        { label: "Dauer", value: "Mai 2024 – Januar 2025" },
        { label: "Tools", value: "Adobe Photoshop, Figma, Miro" },
      ],
    },
    {
      t: "text",
      html: "<h3>Meine Beiträge</h3> <p>Als Founding Product Lead von InProp, einem PropTech-Startup in der Frühphase, habe ich gemeinsam mit den Gründern und Entwicklern geklärt, was in welcher Reihenfolge gebaut wird. Ich habe die User Research durchgeführt, das MVP zugeschnitten, das Produkt in Pilotprojekte gebracht und war als einzige Designerin außerdem für Markenidentität, UI, Prototypen und Designsystem verantwortlich.</p><h3>Design-Herausforderung</h3> <p>Die Herausforderung bestand darin, Stapel papierbasierter Immobiliendokumente in eine einfache, leicht bedienbare digitale Plattform zu verwandeln. Das Design musste KI-gestützte Daten klar darstellen und Eigentümern wie Hausverwaltungen helfen, schnell auf Informationen zuzugreifen, Kosten zu senken, die Nachhaltigkeit zu verbessern und bessere Entscheidungen zu treffen.</p>",
    },
    {
      t: "snapshot",
      headline: "InProp: eine digitale Immobilienakte für neuere Gebäude",
      cards: [
        {
          title: "Problem",
          cls: "pm-card",
          html: "<h5>Problem &amp; Chance</h5><p>Eigentümern, Asset Managern und Hausverwaltungen fehlen oft verlässliche Daten zu ihren Gebäuden. Die Dokumentation ist papierbasiert, verstreut und selten aktuell, was Reparaturen, Modernisierung und Finanzierung erschwert.</p>",
        },
        {
          title: "Zielgruppe",
          cls: "pm-card",
          html: "<h5>Zielgruppe</h5><p>Hausverwaltungen, Asset Manager und Eigentümer. Erster Fokus: Neubauten und Gebäude bis 10 Jahre, bei denen Planungs- und Bestandsdaten bereits vorliegen.</p>",
        },
        {
          title: "Belege",
          cls: "pm-card",
          html: "<h5>Belege</h5><ul><li>5 Nutzerinterviews</li><li>5 Pilotprojekte mit 10 Nutzern und einem Partnerunternehmen (anonymisiert)</li><li>Wettbewerbs- und Workflow-Recherche</li><li>Usability-Tests mit der Zielgruppe</li></ul>",
        },
        {
          title: "Kernerkenntnisse",
          cls: "pm-card",
          html: "<h5>Kernerkenntnisse</h5><ul><li>Papierbasierte Systeme sind langsam und fehleranfällig</li><li>Kein zentrales System verknüpft Daten über Dokumente hinweg</li><li>Fehlende Echtzeitdaten schwächen Bewertungs- und Nachhaltigkeitsentscheidungen</li></ul>",
        },
        {
          title: "Produktentscheidungen",
          cls: "pm-card",
          html: "<h5>Produktentscheidungen</h5><ul><li><strong>Zuerst ein Segment:</strong> neuere Gebäude, bei denen digitale Planungsdaten mit Bestandsdaten verknüpft werden können</li><li><strong>Ältere Gebäude später:</strong> nachträgliche Erfassung über Partner sowie manuelle Eingabe der wenigen vorhandenen Daten</li></ul>",
        },
        {
          title: "Ergebnis",
          cls: "pm-card",
          html: "<h5>Ergebnis</h5><p>Ausgewählt für TU Berlin StarTUps 2024 und das Berliner Startup-Stipendium. Das Produkt ging mit 10 Nutzern in die Pilotphase.</p>",
        },
      ],
    },
    {
      t: "text",
      html: "<h3>User Research &amp; Erkenntnisse</h3> <p><span class=\"h4\">Das Problem verstehen</span><br> Um eine wirksame Lösung zu entwickeln, mussten wir zuerst verstehen, vor welchen Herausforderungen Hausverwaltungen und Eigentümer stehen. In dieser Phase sammelten wir Erkenntnisse für unser Design, damit das Produkt echte Bedürfnisse trifft.</p><h4><strong>Zentrale Research-Methoden</strong></h4> <ul><li><p><strong>Stakeholder-Interviews</strong><br>Gespräche mit Hausverwaltungen, Asset Managern und Eigentümern, um ihre Frustrationen mit den aktuellen Abläufen zu verstehen. Dabei zeigten sich typische Schmerzpunkte, etwa die Ineffizienz papierbasierter Systeme und fehlende integrierte Daten.</p></li> <li><p><strong>Wettbewerbsanalyse</strong><br>Analyse der Plattformen von Wettbewerbern, um Funktionen zu erkennen, die gut funktionieren, und Lücken, in denen InProp eine schlankere, nutzerfreundlichere Erfahrung bieten kann.</p></li> <li><p><strong>User Research</strong><br>Untersuchung der aktuellen Abläufe in der Hausverwaltung, um die Komplexität bei der Verwaltung und Organisation von Gebäudedokumentation besser zu verstehen. Die Research zeigte, dass viele Aufgaben langsam, fehleranfällig und unnötig zeitaufwendig sind.</p></li></ul> <h4><strong>Wichtigste Schmerzpunkte</strong></h4> <ul><li><p>Papierbasierte Systeme sind ineffizient und führen zu langsamen Prozessen, oft mit Fehlern.</p></li> <li><p>Es gibt kein zentrales System, das Daten über verschiedene Dokumente hinweg verbindet. Das führt zu Unordnung und erschwert den Zugriff auf Daten.</p></li> <li><p>Fehlende Echtzeit-Updates und unvollständige Daten beeinträchtigen die Genauigkeit der Immobilienbewertung und Nachhaltigkeitsentscheidungen</p></li></ul>",
    },
    {
      t: "text",
      html: "<h3>Wireframing &amp; UI-Design</h3> <p>Auf Basis der Research-Erkenntnisse habe ich Wireframes entworfen, um Struktur, Ablauf und Funktionen der Plattform festzulegen. In mehreren Iterationen habe ich die UI-Screens verfeinert, damit die Nutzung reibungslos und intuitiv ist</p>",
    },
    {
      ...gallery,
      caption: "Einige High-Fidelity-Wireframe-Screens",
      alt: "InProp: Einige High-Fidelity-Wireframe-Screens",
    },
    {
      t: "text",
      html: "<h3>Usability-Tests</h3> <p>Ich habe Tests mit der Zielgruppe durchgeführt, um Feedback zu zentralen Funktionen einzuholen. Auf Basis ihres Inputs habe ich kleinere Anpassungen vorgenommen, damit die Plattform intuitiv ist und zu den Bedürfnissen der Nutzer passt</p>",
    },
    {
      ...logo,
      html: "<h3>Logo &amp; Markenidentität</h3> <p>Auf Grundlage der Research-Erkenntnisse habe ich mehrere Logo-Konzepte für InProp entwickelt. Das finale Design verbindet Immobilie und Technologie in einem klaren, modernen Stil. Das „I“ ist wie ein Gebäude geformt und steht für die verwalteten Immobilien, das „N“ symbolisiert den Datenfluss. Die Fenster im Logo stehen für Transparenz, Aktivität und die Dynamik von Immobilien.</p>",
      image: { ...logo.image, alt: "InProp: Logo & Markenidentität" },
    },
    {
      ...style,
      html: "<h3>Visueller Styleguide</h3> <p>Eine stimmige Farbpalette sollte die Werte von InProp widerspiegeln: Vertrauen, Innovation und Wachstum. Tiefes Lavendel steht für Vertrauen, ein sanftes Grün sorgt für einen modernen Akzent. Poppins für Überschriften und Roboto für Fließtext sorgen für ein freundliches, professionelles und nutzerfreundliches Design</p>",
      image: { ...style.image, alt: "InProp: Visueller Styleguide" },
    },
    {
      t: "text",
      html: "<h3>Landingpage-Design</h3> <p>Die Landingpage habe ich so gestaltet, dass sie die wichtigsten Funktionen von InProp hervorhebt. Klare Texte und eine einfache Navigation sorgen für eine reibungslose, nutzerfreundliche Erfahrung, die zur Interaktion einlädt</p>",
    },
    { ...landing, alt: "InProp: Landingpage-Design" },
    {
      t: "text",
      html: "<h3>Learnings</h3> <p>Bei InProp habe ich gelernt, mit der riskantesten Annahme zu beginnen und sie mit echten Nutzern zu testen, bevor mehr gebaut wird. Interviews und Pilotprojekte hielten den Umfang klein und das Produkt nützlich. Auf der Designseite habe ich Markenidentität und Designsystem von Grund auf aufgebaut und komplexe Immobiliendaten zu einer Plattform vereinfacht, die klarere Entscheidungen unterstützt</p>",
    },
  ],
  geofree: localize("geofree", {
    1: () => ({
      items: [
        { label: "Meine Rolle", value: "UX-Designerin · Product Discovery" },
        { label: "Dauer", value: "2 Monate" },
        { label: "Tools", value: "Figma, Miro, Canva" },
        { label: "Design-Team", value: "3 Mitglieder" },
      ],
    }),
    2: text("Im TechLabs-UX-Design-Programm habe ich mit einem interdisziplinären Team aus Designern, Entwicklern und Data Scientists gearbeitet. Ich habe die Discovery-Arbeit (Wettbewerbsanalyse, Interviews, Synthese) und die Usability-Tests verantwortet, die entschieden haben, was wir vor dem Abschluss des Designs ändern."),
    3: () => ({
      headline: "GeoFree: vom Müllproblem auf Berlins Straßen zu einem getesteten Produktkonzept",
      cards: [
        card("Problem", "<h5>Problem &amp; Chance</h5><p>Nützliche Gratis-Gegenstände auf Berlins Straßen findet nur, wer zur richtigen Zeit am richtigen Ort ist. So werden gute Dinge zu Abfall.</p>"),
        card("Zielgruppe", "<h5>Zielgruppe</h5><p>Umweltbewusste Berlinerinnen und Berliner, die Dinge verschenken oder abholen. Verglichen mit Kleinanzeigen, Facebook Marketplace und Free Your Stuff (SWOT).</p>"),
        card("Belege", "<h5>Belege</h5><ul><li>5 qualitative Interviews + Affinity Mapping</li><li>Personas und Journey Map</li><li>6 moderierte Remote-Usability-Tests (24–36 Jahre, 3 Aufgaben)</li></ul>"),
        card("Kernerkenntnisse", "<h5>Kernerkenntnisse</h5><ul><li>Die Abholung zu koordinieren ist schwierig, und Abholer erscheinen nicht</li><li>Schenkende wollen nicht viele Rückfragen beantworten</li><li>Die Sicherheit des Abholorts ist ein Anliegen</li></ul>"),
        card("Produktentscheidungen", "<h5>Produktentscheidungen</h5><ul><li><strong>MVP-Umfang:</strong> Karte der verschenkten Gegenstände, Eintrag erstellen, als vergeben markieren</li><li><strong>Nach den Tests:</strong> ähnliche Gegenstände, einfacheres Browsen auf der Karte und eine Statusanzeige bei jedem Gegenstand</li></ul>"),
        card("Ergebnis", "<h5>Ergebnis</h5><p>Ein validierter, hochauflösender PWA-Prototyp im Rahmen des TechLabs-UX-Programms; die Usability-Ergebnisse wurden in drei priorisierte Verbesserungen übersetzt.</p>"),
        card("Metriken", "<span class=\"pm-tag\">hypothetisch</span><h5>Metriken, die ich im Live-Betrieb messen würde</h5><ul><li>Eingestellte Gegenstände pro Woche und Anteil der tatsächlich abgeholten</li><li>Zeit vom Einstellen bis zur Abholung</li><li>No-Show-Rate</li><li>Wiederkehrende Schenkende und Abholende</li></ul>", "pm-card hypo wide"),
        card("Nächste Schritte", "<h5>Was ich als Nächstes tun würde</h5><ol><li>Das Cold-Start-Risiko testen: Erreicht ein Kiez genug Angebot, damit sich die Karte nützlich anfühlt?</li><li>Eine schlanke Abholbestätigung prototypen, um No-Shows zu reduzieren.</li><li>Erfolgsmetriken festlegen, bevor etwas über das MVP hinaus gebaut wird.</li></ol>", "pm-card wide"),
      ],
    }),
    4: () => ({ text: "Das Problem verstehen" }),
    5: text("<h3>Wettbewerbsanalyse</h3> <p>Ich habe Wettbewerber wie Kleinanzeigen, Facebook Marketplace und Free Your Stuff analysiert und ihre Ziele, Stärken, Strategien und Marketingtaktiken bewertet. Zusätzlich habe ich eine SWOT-Analyse für tiefere Einblicke durchgeführt.</p>"),
    6: (b) => alts(b, "GeoFree: Wettbewerbsanalyse"),
    7: text("<h3>Problemstellung:</h3> <p>Berlins Straßen bergen eine Fülle nützlicher Gegenstände, doch um an sie zu kommen, muss man zur richtigen Zeit am richtigen Ort sein. Wer von ihnen profitieren könnte, weiß deshalb oft nichts von ihrer Existenz. Die Folge: Die Stadt kämpft mit immer mehr Abfall auf ihren Straßen.</p>"),
    8: text("<h3>Mögliche Lösung</h3> <p>Eine Progressive Web App (PWA), die Menschen, die ungenutzte Dinge verschenken möchten, mit denen verbindet, die sie brauchen. Sie bietet eine Kartenansicht der verschenkten Gegenstände, einen Bildschirm zum Einstellen von Gegenständen und die Möglichkeit, Gegenstände als nicht mehr verfügbar zu markieren, sobald sie abgeholt wurden. Die App soll Abfall reduzieren und Nachhaltigkeit in Berlin fördern.</p>"),
    9: () => ({ text: "Design-Prozess" }),
    10: () => ({
      items: [
        { id: "section-14", name: "Empathie" },
        { id: "section-21", name: "Definieren" },
        { id: "section-29", name: "Ideenfindung" },
        { id: "section-37", name: "Testen" },
        { id: "section-54", name: "Prototyp" },
      ],
    }),
    11: () => ({ text: "Empathie" }),
    12: text("<h3>Nutzerinterviews</h3> <p>Ich habe 5 ausführliche qualitative Interviews mit umweltbewussten Menschen und Menschen geführt, die sich für Wiederverwendung und Recycling begeistern. Sie lieferten wertvolle Einblicke in die Herausforderungen beim Hinterlassen und Abholen von Gratis-Gegenständen auf der Straße.</p> <p><strong>Einige der wichtigsten Erkenntnisse:</strong></p> <p>„Dass andere vorbeikommen, um Dinge abzuholen, ist schwierig.“</p> <p>„Ich möchte nicht viele Rückfragen zu dem Gegenstand beantworten, den ich verschenke.“</p> <p>„Manchmal erscheint die Person, die den Gegenstand abholen wollte, einfach nicht.“</p> <p>„Sicherheit ist ein Thema, vor allem beim Abholort und beim Gegenstand selbst.“</p> <p></p>"),
    13: text("<h3>Affinity Mapping</h3> <p>Nach den Interviews habe ich die Ergebnisse in einem Affinity-Diagramm geordnet. Durch die Auseinandersetzung mit diesen Erkenntnissen habe ich die Perspektive der Nutzer besser verstanden, was den Designprozess unterstützt hat.</p>"),
    14: img("GeoFree: Affinity Mapping"),
    15: () => ({ text: "Definieren" }),
    16: text("<h3>User Personas</h3> <p>Auf Basis der Research-Ergebnisse habe ich eine Persona entwickelt, mit der ich die Herausforderungen und Chancen der Nutzer besser verstehe. Sie hat mich ständig an meine künftigen Nutzer erinnert und dafür gesorgt, dass ihre Bedürfnisse und Präferenzen im Designprozess im Mittelpunkt blieben.</p>"),
    17: img("GeoFree: User Personas"),
    18: text("<h3>User Journey</h3> <p>Mit dem User Journey Mapping konnte ich die aktuelle Nutzererfahrung analysieren und Verbesserungspotenziale erkennen. Indem ich Schmerzpunkte beseitigt und unnötige Schritte gestrichen habe, habe ich die Gesamterfahrung verbessert, was zu höherer Zufriedenheit und Conversion führt.</p>"),
    19: img("GeoFree: User Journey"),
    20: text("<h3>User Flow</h3> <p>Mit einem tiefen Verständnis unserer Personas habe ich User Flows entworfen, die jeden Schritt ihrer Reise sichtbar machen. Diese sorgfältig gestalteten Abläufe bilden die Handlungen der Nutzer ab und sorgen dafür, dass Aufgaben reibungslos abgeschlossen werden können.</p>"),
    21: img("GeoFree: User Flow"),
    22: text("<h3>Sitemap</h3> <p>Ich habe eine klare, übersichtliche Sitemap entwickelt, die die Navigation erleichtert und die Nutzererfahrung insgesamt verbessert. Die Sitemap half mir, die App zu strukturieren und die wichtigsten Funktionen und Seiten zu priorisieren.</p>"),
    23: img("GeoFree: Sitemap"),
    24: () => ({ text: "Ideenfindung" }),
    25: text("<h3>Wireframes</h3> <p>Ich habe mit Skizzen erster Ideen und Konzepte begonnen, die ich in Low-Fidelity-Wireframes übertragen habe. Von dort ging es weiter zu Mid-Fidelity-Wireframes und schließlich zu High-Fidelity-Wireframes, um das Design abzuschließen.</p>"),
    26: img("GeoFree: Listenansicht", "Listenansicht"),
    27: img("GeoFree: Einige High-Fidelity-Wireframe-Screens", "Einige High-Fidelity-Wireframe-Screens"),
    28: text("<h2>Usability-Tests</h2> Als das GeoFree-Design Form annahm und der High-Fidelity-Prototyp fertig war, war der richtige Zeitpunkt für Usability-Tests gekommen. Ziel war sicherzustellen, dass Nutzer vorgegebene Aufgaben erledigen können, und die dafür benötigte Zeit zu messen.<br><br>Ich habe den Usability-Test mit sechs Teilnehmenden, die unsere Personas abbilden, als moderierten Remote-Test durchgeführt.<br><br>Diese Aufgaben haben die Nutzer im Test bekommen: <ol><li>Suche nach einem bestimmten Gegenstand (z. B. „Kinderspielzeug“) in deiner Nähe.</li> <li>Stelle einen Gegenstand auf GeoFree ein, inklusive Details und Standort.</li> <li>Finde einen Gegenstand, den du eingestellt hast, und versuche, die Details zu bearbeiten.</li></ol>"),
    29: () => ({
      items: [
        { n: "6", label: "Teilnehmende" },
        { n: "24-36", label: "Altersspanne" },
        { n: "3", label: "Aufgaben" },
        { n: "20", label: "Min. pro Person" },
      ],
    }),
    30: media("<h3>Testergebnisse</h3> <p>Bei den Usability-Tests von GeoFree sind mehrere wichtige Erkenntnisse aus den Erfahrungen der Teilnehmenden entstanden. Hier die Highlights der Ergebnisse</p>", "GeoFree: Testergebnisse"),
    31: text("<h2>Das Design verfeinern</h2> <p>Durch die Zusammenfassung der Testergebnisse habe ich die wichtigsten Probleme identifiziert, die behoben werden müssen, um die Plattform zu optimieren.</p>"),
    32: media("<h3>Problem 1</h3> <p>Teilnehmende wünschten sich, auch andere ähnliche Gegenstände zu sehen.<br><br><strong>Vorgeschlagene Änderung:</strong><br>Ich habe weitere interessante Optionen ergänzt, um den Nutzern zusätzliche Auswahl und mögliche Alternativen zu bieten.</p>", "GeoFree: Problem 1"),
    33: media("<h3>Problem 2</h3> <p>Teilnehmende wünschten sich, die verfügbaren Gegenstände in einer Kartenansicht zu sehen.<br><br><strong>Vorgeschlagene Änderung:</strong><br>Ich habe eine Kartenansicht umgesetzt, mit der Nutzer Gegenstände in ihrer Umgebung einfach durchsuchen und finden können.<br></p>", "GeoFree: Problem 2"),
    34: media("<h3>Problem 3</h3> <p>Teilnehmende schlugen eine Statusanzeige bei jedem Gegenstand vor. <br><br><strong>Vorgeschlagene Änderung:</strong><br>Ich habe für jeden Gegenstand eine Statusanzeige ergänzt, die zeigt, ob er verfügbar oder bereits abgeholt ist. So sehen Nutzer den Status auf einen Blick, ohne jeden Gegenstand einzeln öffnen zu müssen.</p>", "GeoFree: Problem 3"),
    35: text("<h2>Styleguide</h2>"),
    36: img("GeoFree: Styleguide"),
    37: text("<h2>Finales Design</h2>"),
    38: img("GeoFree: Finales Design"),
    39: () => ({ text: "Prototyp" }),
    40: () => ({
      items: [
        { title: "Gegenstand verschenken", src: "https://www.youtube-nocookie.com/embed/BM5CqZbFvSU", w: 315, h: 560 },
        { title: "Gegenstand abholen", src: "https://www.youtube-nocookie.com/embed/fCaYR5K9UGA", w: 315, h: 560 },
      ],
    }),
    41: text("<h3>Fazit</h3> <p>GeoFree hat mir gezeigt, dass Evidenz die Roadmap bestimmen sollte. Fünf Interviews machten deutlich, dass Koordination und Vertrauen, nicht nur das Finden, die eigentlichen Probleme waren. Sechs Usability-Tests haben vages Feedback anschließend in drei konkrete, priorisierte Änderungen übersetzt. Würde ich es als Product Managerin weiterführen, würde ich zuerst die Angebotsdichte in einem Kiez validieren und Erfolgsmetriken definieren, bevor ich Features ergänze.</p> <h3>Intuitives Design entsteht, wenn das <span>aktuelle Wissen</span> dem <span>Zielwissen</span> entspricht.</h3> <h4>—Jared Spool</h4>"),
  }),
  ckob: localize("ckob", {
    1: () => ({
      items: [
        { label: "Meine Rolle", value: "UX-Designerin · Product Discovery" },
        { label: "Dauer", value: "2 Monate" },
        { label: "Tools", value: "Figma, Miro, Canva" },
      ],
    }),
    2: text("Im Design-Programm der Redi School habe ich dieses Projekt als Einzelperson von Anfang bis Ende verantwortet: das Problem formulieren, Nutzer und Wettbewerber untersuchen, entscheiden, was sich ändert und was bleibt, und das Ergebnis mit Usability-Tests validieren."),
    3: () => ({
      headline: "Creative Kids of Berlin: Reibung bei der Workshop-Anmeldung beseitigen",
      cards: [
        card("Problem", "<h5>Problem &amp; Chance</h5><p>Eltern finden Workshop-Details und die Anmeldung nur mit Mühe, weil die Anmeldung papierbasiert war und die Informationen auf der Website verstreut lagen.</p>"),
        card("Zielgruppe", "<h5>Zielgruppe</h5><p>Eltern, die bereichernde Workshops für ihre Kinder suchen, und kreative junge Erwachsene. Verglichen mit ArtNuts, Urban Art Kids und Little Art (SWOT).</p>"),
        card("Belege", "<h5>Belege</h5><ul><li>8 Remote-Nutzerinterviews</li><li>Persona, Journey Map und User Flows</li><li>6 moderierte Remote-Usability-Tests (28–40 Jahre, 3 Aufgaben)</li></ul>"),
        card("Kernerkenntnisse", "<h5>Kernerkenntnisse</h5><ul><li>Die Startseite verwirrte Erstbesucher</li><li>Die reine Papieranmeldung wirkte altmodisch</li><li>Termine und Verfügbarkeit waren schwer zu finden</li></ul>"),
        card("Produktentscheidungen", "<h5>Produktentscheidungen</h5><ul><li><strong>Online-Anmeldung</strong> ersetzt Papierformulare</li><li><strong>Eine Workshop-Seite</strong> mit Terminen und Details</li><li><strong>Einfachere Navigation:</strong> Start, Workshops, Über uns, Kontakt; „Über uns“ mit der Konzeptseite zusammengeführt</li><li>Instagram im Kontaktbereich ergänzt</li></ul>"),
        card("Ergebnis", "<h5>Ergebnis</h5><p>Die Testpersonen berichteten von einfacherer Navigation, einer simpleren Anmeldung und klareren Informationen. Die Ergebnisse sind qualitativ; das Redesign wurde als Prototyp im Redi-School-Programm geliefert.</p>"),
        card("Metriken", "<span class=\"pm-tag\">hypothetisch</span><h5>Metriken, die ich im Live-Betrieb messen würde</h5><ul><li>Abschlussrate der Anmeldung und Abbruchschritt</li><li>Gebuchte Workshops pro Monat</li><li>Zeit bis zum Finden der Workshop-Termine</li><li>Support-E-Mails zur Anmeldung</li></ul>", "pm-card hypo wide"),
        card("Nächste Schritte", "<h5>Was ich als Nächstes tun würde</h5><ol><li>Bedarf an Zahlung und Kapazitätsverwaltung mit dem Veranstalter validieren, bevor ich es baue.</li><li>Den Anmeldetrichter messbar machen, um den größten Abbruch zu finden.</li><li>Die neue Workshop-Seite per A/B-Test gegen die alte Struktur testen.</li></ol>", "pm-card wide"),
      ],
    }),
    4: text("<h3>Problemstellung:</h3> <p>„Eltern, die ansprechende und bereichernde Workshops für ihre Kinder suchen, haben Schwierigkeiten, ihre Präferenzen einzugeben und die Online-Anmeldung zu nutzen. Das Ergebnis ist eine umständliche und ineffiziente Nutzererfahrung.“</p>"),
    5: text("<h3>Wettbewerbsanalyse</h3> <p>Ich habe mit einer gründlichen Wettbewerbsrecherche zu Workshop-Anbietern in Berlin begonnen, um ihr Angebot zu verstehen. Zusätzlich habe ich eine SWOT-Analyse für drei Berliner Kunst-Apps durchgeführt: „ArtNuts“, „Urban Art Kids“ und „Little Art“.</p>"),
    6: (b) => alts(b, "Creative Kids of Berlin: Wettbewerbsanalyse"),
    7: media("<h3>Nutzerinterviews</h3> <p>Ich habe 8 Personen remote interviewt, die sich für Workshops für sich selbst oder ihre Kinder interessieren. Die Ergebnisse dienten als fortlaufender Bezugspunkt und haben meinen Designprozess stark geprägt.<br><br><strong>Einige der wichtigsten Erkenntnisse:</strong></p> <p>„Das Layout der Startseite hat mich bei meinem ersten Besuch verwirrt.“</p> <p>„Die reine Papieranmeldung fand ich altmodisch und umständlich.“</p> <p>„Es war schwer, Workshop-Details, Termine und Verfügbarkeit zu finden.“</p>", "Creative Kids of Berlin: Nutzerinterviews"),
    8: text("<h3><strong>User Persona &amp; User Journey</strong></h3> <p>Um die Bedürfnisse und Präferenzen der Nutzer besser zu verstehen, habe ich eine ausführliche Persona entwickelt und ihre Journey abgebildet. So konnte ich ihre Schmerzpunkte erkennen und Verbesserungschancen aufdecken.</p>"),
    9: img("Creative Kids of Berlin: User Persona & User Journey"),
    10: img("Creative Kids of Berlin: User Persona & User Journey"),
    11: text("<h3>Mögliche Lösung</h3> <p><br>Die Lösung ist eine ansprechende, benutzerfreundliche Website mit Online-Anmeldung und klaren Informationen zu den Workshops. Durch intuitives Design und reibungslose Navigation erhöht sie Engagement und Zugänglichkeit und hilft Eltern, passende Workshops für die Bedürfnisse und Interessen ihrer Kinder einfach zu finden, auszuwählen und zu buchen.</p>"),
    12: text("<h3>User Flow</h3> <p>Ausgehend von den zentralen Zielen der Persona habe ich einen User Flow erstellt, mit dem Nutzer auf der Website ihre Ziele erreichen.</p>"),
    13: img("Creative Kids of Berlin: User Flow"),
    14: text("<h3><strong>Sitemap</strong></h3> <p>Ich habe eine knappe Sitemap mit vier Hauptseiten erstellt: Start, Workshops, Über uns und Kontaktformular. Diese intuitive Struktur hilft Nutzern, sich zurechtzufinden und die gesuchten Informationen auf der Website zu finden.</p>"),
    15: img("Creative Kids of Berlin: Sitemap"),
    16: text("<h3>Wireframes</h3> <p>Auf Basis erster Ideen und Details habe ich Low-Fidelity-Wireframes erstellt. Als Struktur von Inhalt und Funktionen stand, ging ich zu Mid-Fidelity-Wireframes über und danach zu High-Fidelity-Wireframes.</p> <p>Nachdem ich mehrere Konzeptskizzen entwickelt hatte, habe ich Low-Fidelity-Wireframes erstellt, um das Design weiter zu verfeinern. Sie gaben Inhalt und Funktionen eine Grundstruktur. Danach folgten Mid-Fidelity-Wireframes mit mehr Details und Elementen. Zuletzt habe ich High-Fidelity-Wireframes erstellt, die das finale visuelle Design und die Benutzeroberfläche des Projekts festhalten.</p>"),
    17: img("Creative Kids of Berlin: Startseite", "Startseite"),
    18: text("<h2><strong>Redesign</strong></h2>"),
    19: text("<h4><strong>Vorher/Nachher – Startseite</strong></h4> <p>Vor dem Redesign war die Startseite verwirrend und ohne klaren Einstiegspunkt. Danach zeigt sie in knapper Form den Zweck der Website und die Vielfalt der angebotenen Workshops.</p>"),
    20: img("Creative Kids of Berlin: Vorher/Nachher – Startseite"),
    21: text("<h4><strong>Vorher/Nachher – Workshop-Seite</strong></h4> <p>Früher zeigte die Workshop-Seite nur wöchentliche Workshops, während Ferien- und Eltern-Kind-Workshops auf separaten Seiten lagen. Im Redesign habe ich alle Workshops auf einer Seite zusammengeführt. Das vereinfacht die Nutzung: Besucher können die verschiedenen Workshop-Optionen leicht erkunden und fundiert auswählen.</p>"),
    22: img("Creative Kids of Berlin: Vorher/Nachher – Workshop-Seite"),
    23: text("<h4><strong>Vorher/Nachher – Anmeldeseite</strong></h4> <p>Weil die Anmeldung nur auf Papierformularen beruhte und es keine Online-Option gab, habe ich ein Online-Anmeldeformular umgesetzt. Diese gezielte Verbesserung sollte den Komfort maximieren und das erkannte Nutzerproblem wirksam lösen.</p>"),
    24: img("Creative Kids of Berlin: Vorher/Nachher – Anmeldeseite"),
    25: text("<h4><strong>Vorher/Nachher – Über-uns-Seite</strong></h4> <p>Ich habe ihr Konzept und die „Über uns“-Informationen auf einer Seite zusammengeführt, damit Nutzer ihre Design-Philosophie, ihre Überzeugungen und ihre Gründungsgeschichte ganzheitlich verstehen.</p>"),
    26: img("Creative Kids of Berlin: Vorher/Nachher – Über-uns-Seite"),
    27: text("<h4><strong>Vorher/Nachher – Kontaktseite</strong></h4> <p>Ich habe das Kontaktformular angepasst und ihr Instagram-Profil eingebunden, um ihre Online-Präsenz und Sichtbarkeit zu steigern. Das erhöht die Chance, Aufmerksamkeit zu gewinnen und Workshop-Buchungen zu fördern.</p>"),
    28: img("Creative Kids of Berlin: Vorher/Nachher – Kontaktseite"),
    29: text("<h3>Usability-Tests</h3> <p>Nach dem Redesign der Creative-Kids-of-Berlin-Website habe ich eine Usability-Testphase durchgeführt, um die Wirkung der Änderungen zu prüfen und Feedback von Nutzern einzuholen. Ziel war sicherzustellen, dass die neue Website die zuvor erkannten Usability-Probleme löst und eine bessere Nutzererfahrung bietet.</p> <p>Sechs Teilnehmende, sowohl Eltern auf der Suche nach Kinder-Workshops als auch kreative junge Erwachsene, nahmen an dem moderierten Remote-Usability-Test teil. Sie bekamen Aufgaben, um die Wirksamkeit der Website zu prüfen:</p> <ol><li><p>Wähle einen Sommer-Workshop für ein 8-jähriges Kind aus und melde dich an.</p></li> <li><p>Finde weitere Details zu einem bestimmten Workshop und erkunde die Kontaktmöglichkeiten.</p></li> <li><p>Reserviere einen wöchentlichen Workshop am Donnerstag auf Deutsch, der zu den Interessen eines 12-Jährigen passt.</p></li></ol>"),
    30: () => ({
      items: [
        { n: "6", label: "Teilnehmende" },
        { n: "28-40", label: "Altersspanne" },
        { n: "3", label: "Aufgaben" },
        { n: "20", label: "Min. pro Person" },
      ],
    }),
    31: text("<h3>Testergebnisse</h3> <ul><li><p><strong>Bessere Navigation</strong>: Teilnehmende fanden Workshops dank klarerer Bezeichnungen und Kategorien leichter.</p></li> <li><p><strong>Schlankere Anmeldung</strong>: Das benutzerfreundliche Online-Anmeldesystem vereinfachte den Ablauf.</p></li> <li><p><strong>Bessere Informationen</strong>: Detaillierte Workshop-Informationen, darunter Termine und Preise, kamen gut an.</p></li> <li><p><strong>Positives visuelles Design</strong>: Das ansprechende Design erhielt positives Feedback.</p></li> <li><p><strong>Effiziente Online-Interaktion</strong>: Online-Anmeldung und Zahlungsoptionen wurden wegen ihres Komforts gut aufgenommen.</p></li></ul>"),
    32: text("<h3>Styleguide</h3>"),
    33: img("Creative Kids of Berlin: Styleguide"),
    34: text("<h3><strong>Prototyp</strong></h3>"),
    36: text("<h3>Fazit</h3> <p>Die wichtigste Lektion war, vom Ziel der Nutzer (sich für einen Workshop anzumelden) auszugehen und alles zu streichen, was im Weg stand. Acht Interviews wiesen auf dieselben wenigen Reibungspunkte hin, die Priorisierung war daher einfach: zuerst die Online-Anmeldung, dann klarere Navigation und Informationen. Als Product Managerin würde ich heute Funnel-Metriken ergänzen, um die Wirkung nach dem Launch zu belegen.</p>"),
  }),
};
