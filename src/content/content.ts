import type { Lang, Slug } from "./site";

export type Snapshot = {
  problem: string;
  audience: string;
  evidence: string;
  insights: string;
  decisions: string;
  outcome: string;
};

export type CaseStudy = {
  slug: Slug;
  title: string;
  /** Translated per language. */
  snapshot: Record<Lang, Snapshot>;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "inprop",
    title: "InProp",
    snapshot: {
      en: {
        problem:
          "Owners, asset managers and property managers often lack reliable data about their buildings. Documentation is paper-based, scattered and rarely updated, which makes repairs, modernisation and financing harder.",
        audience:
          "Property managers, asset managers and homeowners. First focus: new builds and buildings up to 10 years old, where planning and as-built data already exist.",
        evidence:
          "5 user interviews; 5 pilots with 10 users and a partner company (anonymised); competitor and workflow research; usability testing with the target audience.",
        insights:
          "Paper-based systems are slow and error-prone. No central system connects data across documents. Missing real-time data weakens valuation and sustainability decisions.",
        decisions:
          "Segment first: newer buildings, where digital planning data can be linked to as-built data. Older buildings later: retrospective surveying through partners, plus manual entry of the little data available.",
        outcome:
          "Selected for TU Berlin StarTUps 2024 and the Berlin Startup Scholarship. Took the product to pilots with 10 users.",
      },
      de: {
        problem:
          "Eigentümern, Asset Managern und Hausverwaltungen fehlen oft verlässliche Daten zu ihren Gebäuden. Die Dokumentation ist papierbasiert, verstreut und selten aktuell, was Reparaturen, Modernisierung und Finanzierung erschwert.",
        audience:
          "Hausverwaltungen, Asset Manager und Eigentümer. Erster Fokus: Neubauten und Gebäude bis 10 Jahre, bei denen Planungs- und Bestandsdaten bereits vorliegen.",
        evidence:
          "5 Nutzerinterviews; 5 Pilotprojekte mit 10 Nutzern und einem Partnerunternehmen (anonymisiert); Wettbewerbs- und Workflow-Recherche; Usability-Tests mit der Zielgruppe.",
        insights:
          "Papierbasierte Systeme sind langsam und fehleranfällig. Kein zentrales System verknüpft Daten über Dokumente hinweg. Fehlende Echtzeitdaten schwächen Bewertungs- und Nachhaltigkeitsentscheidungen.",
        decisions:
          "Zuerst Neubauten, bei denen digitale Planungsdaten mit Bestandsdaten verknüpft werden können. Ältere Gebäude später: nachträgliche Erfassung über Partner sowie manuelle Eingabe der wenigen vorhandenen Daten.",
        outcome:
          "Ausgewählt für TU Berlin StarTUps 2024 und das Berliner Startup-Stipendium. Das Produkt ging mit 10 Nutzern in die Pilotphase.",
      },
    },
  },
  {
    slug: "geofree",
    title: "GeoFree",
    snapshot: {
      en: {
        problem:
          "Useful free items on Berlin's streets are only found by people who happen to be in the right place at the right time, so good items become waste.",
        audience:
          "Environmentally minded Berliners who give away or pick up items. Benchmarked against Kleinanzeigen, Facebook Marketplace and Free Your Stuff (SWOT).",
        evidence:
          "5 qualitative interviews with affinity mapping; personas and a journey map; 6 moderated remote usability tests (ages 24–36, 3 tasks).",
        insights:
          "Coordinating pick-up is hard and no-shows happen. Givers do not want to answer many questions. Safety of the pick-up place is a concern.",
        decisions:
          "MVP scope: a map of donated items, a post-an-item flow and mark-as-taken. After testing: similar items, easier map browsing and a status indicator on every item.",
        outcome:
          "A validated high-fidelity PWA prototype delivered inside the TechLabs UX program, with the usability findings turned into three prioritised fixes.",
      },
      de: {
        problem:
          "Nützliche Gratis-Gegenstände auf Berlins Straßen findet nur, wer zur richtigen Zeit am richtigen Ort ist. So werden gute Dinge zu Abfall.",
        audience:
          "Umweltbewusste Berlinerinnen und Berliner, die Dinge verschenken oder abholen. Verglichen mit Kleinanzeigen, Facebook Marketplace und Free Your Stuff (SWOT).",
        evidence:
          "5 qualitative Interviews mit Affinity Mapping; Personas und Journey Map; 6 moderierte Remote-Usability-Tests (24–36 Jahre, 3 Aufgaben).",
        insights:
          "Die Abholung zu koordinieren ist schwierig, und Abholer erscheinen nicht. Schenkende wollen nicht viele Rückfragen beantworten. Die Sicherheit des Abholorts ist ein Anliegen.",
        decisions:
          "MVP-Umfang: Karte der verschenkten Gegenstände, Eintrag erstellen, als vergeben markieren. Nach den Tests: ähnliche Gegenstände, einfacheres Browsen auf der Karte und eine Statusanzeige bei jedem Gegenstand.",
        outcome:
          "Ein validierter, hochauflösender PWA-Prototyp im Rahmen des TechLabs-UX-Programms; die Usability-Ergebnisse wurden in drei priorisierte Verbesserungen übersetzt.",
      },
    },
  },
  {
    slug: "ckob",
    title: "Creative Kids of Berlin",
    snapshot: {
      en: {
        problem:
          "Parents struggle to find workshop details and register, because registration was paper-based and information was scattered across the site.",
        audience:
          "Parents looking for enriching workshops for their children, and creative young adults. Benchmarked against ArtNuts, Urban Art Kids and Little Art (SWOT).",
        evidence:
          "8 remote user interviews; persona, journey map and user flows; 6 moderated remote usability tests (ages 28–40, 3 tasks).",
        insights:
          "The homepage confused first-time visitors. Paper-only registration felt old-fashioned. Schedules and availability were hard to find.",
        decisions:
          "Online registration replaces paper forms. One Workshops page with schedule and details together. Simpler navigation (Home, Workshops, About, Contact), with About merged with the concept page. Instagram added to Contact.",
        outcome:
          "Testers reported easier navigation, a simpler registration flow and clearer information. Results were qualitative; the redesign was delivered as a prototype in the Redi School program.",
      },
      de: {
        problem:
          "Eltern finden Workshop-Details und die Anmeldung nur mit Mühe, weil die Anmeldung papierbasiert war und die Informationen auf der Website verstreut lagen.",
        audience:
          "Eltern, die bereichernde Workshops für ihre Kinder suchen, und kreative junge Erwachsene. Verglichen mit ArtNuts, Urban Art Kids und Little Art (SWOT).",
        evidence:
          "8 Remote-Nutzerinterviews; Persona, Journey Map und User Flows; 6 moderierte Remote-Usability-Tests (28–40 Jahre, 3 Aufgaben).",
        insights:
          "Die Startseite verwirrte Erstbesucher. Die reine Papieranmeldung wirkte altmodisch. Termine und Verfügbarkeit waren schwer zu finden.",
        decisions:
          "Online-Anmeldung ersetzt Papierformulare. Eine Workshop-Seite mit Terminen und Details. Einfachere Navigation (Start, Workshops, Über uns, Kontakt), wobei „Über uns“ mit der Konzeptseite zusammengeführt wurde. Instagram im Kontaktbereich ergänzt.",
        outcome:
          "Die Testpersonen berichteten von einfacherer Navigation, einer simpleren Anmeldung und klareren Informationen. Die Ergebnisse sind qualitativ; das Redesign wurde als Prototyp im Redi-School-Programm geliefert.",
      },
    },
  },
];

export type Role = { title: string; org: string; period: string };

/** InProp title per ADR 0003 / spec "Port decisions"; other titles verbatim from the CV. Never "CXO". */
export const ROLES: Record<Lang, Role[]> = {
  en: [
    { title: "Founding Product Lead, Design and Strategy", org: "InProp – Berlin, Germany", period: "May 2024 – Jan 2025" },
    { title: "UI/UX Designer Intern", org: "Aakruti Design Studio – Remote", period: "Jan 2024 – Apr 2024" },
    { title: "Associate Analyst", org: "Google – Hyderabad, India", period: "Dec 2017 – May 2018" },
  ],
  de: [
    { title: "Gründerin und Product Lead, Design und Strategie", org: "InProp – Berlin, Deutschland", period: "Mai 2024 – Januar 2025" },
    { title: "UI UX Designer Praktikantin", org: "Aakruti Design Studio – Remote", period: "Jan 2024 – April 2024" },
    { title: "Associate Analystin", org: "Google – Hyderabad, Indien", period: "Dez 2017 – Mai 2018" },
  ],
};

export const UI = {
  en: {
    siteTitle: "Manvitha Konkimalla – Product Manager",
    siteDescription:
      "Portfolio of Manvitha Konkimalla, a Berlin-based Product Manager. Product case studies from discovery and prioritisation to launch.",
    nav: { projects: "Projects", about: "About", contact: "Contact" },
    navTitles: { projects: "Latest projects", about: "A little bit about me" },
    menu: "menu",
    logoAlt: "personal website logo",
    heroKicker: "product_manager · berlin",
    heroGreeting: "Hello. I'm",
    heroName: "Manvitha Konkimalla",
    portraitAlt: "Portrait of Manvitha Konkimalla",
    homeIntro:
      "I’m a Berlin-based product manager. I turn user problems into products, from discovery and prioritisation to launch. Previously Founding Product Lead, Design and Strategy at InProp, a TU Berlin-backed PropTech startup.",
    status: "Open to Product Manager & Product Owner roles · Berlin · English (fluent) · German (B2)",
    marquee: [
      "Product Discovery", "MVP Scoping", "Feature Prioritisation", "User Research", "Usability Testing",
      "Requirements Clarification", "Stakeholder Alignment", "User Journey Mapping", "Prototyping",
    ],
    howLabel: "how I work",
    howTitle: "From messy problem to shipped product.",
    how: [
      { title: "Discover", text: "User interviews, competitor analysis and pain-point mapping to find the problem worth solving." },
      { title: "Prioritise", text: "Scope an MVP, weigh trade-offs and decide what to build first and what to cut." },
      { title: "Deliver", text: "Work daily with developers: clear requirements, prototypes, reviews and iteration." },
      { title: "Learn", text: "Pilots and usability tests tell us what to keep, fix or drop, then the loop repeats." },
    ],
    workLabel: "selected work",
    workTitle: "Product case studies.",
    cards: {
      inprop: { headline: "Founding Product Lead at a PropTech startup", tags: "Product Strategy • Discovery • MVP" },
      geofree: { headline: "Find your Freebies - Web App", tags: "User Research • Discovery • PWA" },
      ckob: { headline: "Art Workshops for Kids & Teens", tags: "User Research • Website Redesign" },
    },
    contactLabel: "contact",
    contactHeadline: ["Hiring for product?", "Let's talk."],
    form: {
      name: "Name", namePh: "Enter your name",
      email: "Email Address", emailPh: "Enter your email",
      message: "Message", messagePh: "Enter your message",
      submit: "Submit",
      subject: "Hello from your portfolio",
      note: "Opens your email app with the message ready to send.",
      direct: "Or write directly:",
    },
    aboutTitle: "About",
    aboutIntro: "I enjoy figuring out how to make things work better.",
    careerPath: ["Engineering", "Fashion", "UX Design", "Product Management"],
    aboutBody: [
      "I am a Berlin-based product manager from India with a background in electronics engineering, fashion and UX design. I specialise in turning messy user problems into clear, viable products, and I work best where discovery, design and engineering meet.",
      "My path into product started early while helping run my mother’s ethnic Indian clothing boutique, where I learned to spot what customers actually need. After my Bachelor’s in Electronics and Communication Engineering, I worked at Google analysing data workflows and operational processes, an experience that grounded me in quality requirements and process efficiency. I then took time away from work for maternity leave, returned through a UI/UX design internship at Aakruti Design Studio, and moved from there into product management.",
      "At InProp, a PropTech startup supported by TU Berlin and the Berlin Startup Scholarship, I served as Founding Product Lead, Design and Strategy, leading product strategy and development. Working alongside the co-founders, I shaped the product vision, ran user interviews and usability tests, prioritised features for our onboarding and dashboard experiences, and collaborated closely with developers to ship and iterate on solutions. Along the way, I also built an accessible design system that accelerated our design iterations by 40%. From 2025 to 2026, I focused on strengthening my German, earning my telc B2 Beruf certification so I can collaborate seamlessly with German-speaking teams and users.",
      "I am detail-oriented and believe that both form and function are essential to meaningful products. I rely on rapid prototyping, user research and analytics to validate ideas early and make evidence-based product decisions.",
      "Outside of work, I enjoy cooking and experimenting with different cuisines, traveling to gain fresh perspectives, and expressing creativity through dance and quilling.",
    ],
    skillsHeading: "I have experience with the following:",
    skillsTitle: "Skills",
    skills: [
      "Product Strategy & Discovery", "Feature Prioritisation", "User Research & Usability Testing",
      "Requirements Clarification", "Cross-functional & Developer Collaboration", "User Journey Mapping",
      "Prototyping", "Design Systems & Branding", "Process Documentation", "HTML & CSS (front-end basics)",
    ],
    toolsTitle: "Software/Tools",
    tools: ["Jira & Confluence", "Figma", "Miro", "Google Analytics 4", "Mixpanel", "Claude & Cursor", "Adobe Photoshop"],
    experienceTitle: "Experience",
    languagesTitle: "Languages",
    languages: ["English (fluent)", "German (B2)", "Telugu (native)", "Hindi (fluent)"],
    snapshotTitle: "Product snapshot",
    snapshotLabels: {
      problem: "Problem", audience: "Audience", evidence: "Evidence",
      insights: "Key insights", decisions: "Decisions", outcome: "Outcome",
    },
    collab: "Contact me here if you want to collaborate",
    footerRights: "© Manvitha Konkimalla",
    social: { linkedin: "LinkedIn", dribbble: "Dribbble", email: "Email" },
    notFoundTitle: "Page not found",
    notFoundText: "This page does not exist. It may have moved or the link may be mistyped.",
    notFoundHome: "Back to the home page",
    switchTo: "Deutsch",
  },
  de: {
    siteTitle: "Manvitha Konkimalla – Product Managerin",
    siteDescription:
      "Portfolio von Manvitha Konkimalla, Product Managerin in Berlin. Produkt-Case-Studies von Discovery und Priorisierung bis zum Launch.",
    nav: { projects: "Projekte", about: "Über mich", contact: "Kontakt" },
    navTitles: { projects: "Aktuelle Projekte", about: "Ein bisschen über mich" },
    menu: "Menü",
    logoAlt: "Logo der persönlichen Website",
    heroKicker: "product_manager · berlin",
    heroGreeting: "Hallo. Ich bin",
    heroName: "Manvitha Konkimalla",
    portraitAlt: "Porträt von Manvitha Konkimalla",
    homeIntro:
      "Ich bin Product Managerin in Berlin. Ich mache aus Nutzerproblemen Produkte, von Discovery und Priorisierung bis zum Launch. Zuvor Founding Product Lead, Design und Strategie bei InProp, einem PropTech-Startup mit Unterstützung der TU Berlin.",
    status: "Offen für Product-Manager- und Product-Owner-Rollen · Berlin · Englisch (fließend) · Deutsch (B2)",
    marquee: [
      "Product Discovery", "MVP-Abgrenzung", "Feature-Priorisierung", "User Research", "Usability-Tests",
      "Anforderungsklärung", "Stakeholder-Abstimmung", "User-Journey-Mapping", "Prototyping",
    ],
    howLabel: "so arbeite ich",
    howTitle: "Vom unklaren Problem zum fertigen Produkt.",
    how: [
      { title: "Entdecken", text: "Nutzerinterviews, Wettbewerbsanalyse und Pain-Point-Mapping, um das Problem zu finden, das sich zu lösen lohnt." },
      { title: "Priorisieren", text: "Ein MVP abgrenzen, Zielkonflikte abwägen und entscheiden, was zuerst gebaut wird und was entfällt." },
      { title: "Umsetzen", text: "Täglich mit Entwicklern arbeiten: klare Anforderungen, Prototypen, Reviews und Iteration." },
      { title: "Lernen", text: "Piloten und Usability-Tests zeigen, was bleibt, was verbessert wird und was entfällt. Dann beginnt der Kreislauf von vorn." },
    ],
    workLabel: "ausgewählte arbeiten",
    workTitle: "Produkt-Case-Studies.",
    cards: {
      inprop: { headline: "Founding Product Lead bei einem PropTech-Startup", tags: "Produktstrategie • Discovery • MVP" },
      geofree: { headline: "Finde deine Gratis-Fundstücke - Web-App", tags: "User Research • Discovery • PWA" },
      ckob: { headline: "Kunst-Workshops für Kinder und Jugendliche", tags: "User Research • Website-Redesign" },
    },
    contactLabel: "kontakt",
    contactHeadline: ["Du suchst Produktkompetenz?", "Sprechen wir."],
    form: {
      name: "Name", namePh: "Dein Name",
      email: "E-Mail-Adresse", emailPh: "Deine E-Mail-Adresse",
      message: "Nachricht", messagePh: "Deine Nachricht",
      submit: "Senden",
      subject: "Hallo über dein Portfolio",
      note: "Öffnet dein E-Mail-Programm mit der fertigen Nachricht.",
      direct: "Oder schreib direkt an:",
    },
    aboutTitle: "Über mich",
    aboutIntro: "Ich finde gern heraus, wie Dinge besser funktionieren.",
    careerPath: ["Ingenieurwesen", "Mode", "UX-Design", "Product Management"],
    aboutBody: [
      "Ich bin Product Managerin in Berlin, ursprünglich aus Indien, mit Hintergrund in Elektrotechnik, Mode und UX-Design. Ich verwandle unübersichtliche Nutzerprobleme in klare, tragfähige Produkte und arbeite am besten dort, wo Discovery, Design und Entwicklung zusammentreffen.",
      "Mein Weg ins Product Management begann früh: Ich habe die Boutique für indische Kleidung meiner Mutter mitgeführt und dabei gelernt, zu erkennen, was Kunden wirklich brauchen. Nach meinem Bachelor in Elektronik und Kommunikationstechnik arbeitete ich bei Google an der Analyse von Daten-Workflows und operativen Prozessen. Diese Erfahrung hat mein Verständnis für Qualitätsanforderungen und Prozesseffizienz geprägt. Danach war ich in Elternzeit, bin über ein UI/UX-Design-Praktikum bei Aakruti Design Studio zurückgekehrt und von dort ins Product Management gewechselt.",
      "Bei InProp, einem PropTech-Startup mit Unterstützung der TU Berlin und des Berliner Startup-Stipendiums, war ich Gründerin und Product Lead, Design und Strategie, und verantwortete Produktstrategie und -entwicklung. Gemeinsam mit den Mitgründern habe ich die Produktvision geprägt, Nutzerinterviews und Usability-Tests durchgeführt, Features für Onboarding und Dashboard priorisiert und eng mit Entwicklern zusammengearbeitet, um Lösungen auszuliefern und weiterzuentwickeln. Außerdem habe ich ein barrierefreies Designsystem aufgebaut, das unsere Design-Iterationen um 40 % beschleunigt hat. 2025 bis 2026 habe ich mein Deutsch vertieft und die telc-B2-Beruf-Zertifizierung erworben, um nahtlos mit deutschsprachigen Teams und Nutzern zusammenzuarbeiten.",
      "Ich arbeite detailorientiert und bin überzeugt, dass Form und Funktion gleichermaßen für sinnvolle Produkte wesentlich sind. Mit schnellen Prototypen, Nutzerforschung und Analytics validiere ich Ideen früh und treffe evidenzbasierte Produktentscheidungen.",
      "In meiner Freizeit koche ich gern und probiere verschiedene Küchen aus, reise, um neue Perspektiven zu gewinnen, und lebe meine Kreativität beim Tanzen und Quilling aus.",
    ],
    skillsHeading: "Erfahrung habe ich mit Folgendem:",
    skillsTitle: "Fähigkeiten",
    skills: [
      "Produktstrategie und Discovery", "Feature-Priorisierung", "User Research und Usability-Tests",
      "Anforderungsklärung", "Funktionsübergreifende Zusammenarbeit und Zusammenarbeit mit Entwicklern",
      "User-Journey-Mapping", "Prototyping", "Designsysteme und Branding", "Prozessdokumentation",
      "HTML und CSS (Frontend-Grundlagen)",
    ],
    toolsTitle: "Software/Tools",
    tools: ["Jira & Confluence", "Figma", "Miro", "Google Analytics 4", "Mixpanel", "Claude & Cursor", "Adobe Photoshop"],
    experienceTitle: "Berufserfahrung",
    languagesTitle: "Sprachen",
    languages: ["Englisch (fließend)", "Deutsch (B2)", "Telugu (Muttersprache)", "Hindi (fließend)"],
    snapshotTitle: "Produkt-Snapshot",
    snapshotLabels: {
      problem: "Problem", audience: "Zielgruppe", evidence: "Belege",
      insights: "Kernerkenntnisse", decisions: "Entscheidungen", outcome: "Ergebnis",
    },
    collab: "Schreib mir, wenn du zusammenarbeiten möchtest",
    footerRights: "© Manvitha Konkimalla",
    social: { linkedin: "LinkedIn", dribbble: "Dribbble", email: "E-Mail" },
    englishOnlyBanner: "Der Rest dieser Case Study ist auf Englisch verfügbar.",
    switchTo: "English",
  },
} as const;
