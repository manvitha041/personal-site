// Generated from the Old site's case-study pages, then hand-edited. English-only (ADR 0002).
export type Img = { src: string; w?: number; h?: number; alt: string };
export type Block =
  | { t: "hero"; src: string }
  | { t: "meta"; items: { label: string; value: string }[] }
  | { t: "intro"; html: string }
  | { t: "snapshot"; headline: string; cards: { title: string; html: string; cls: string }[] }
  | { t: "title"; id: string; text: string }
  | { t: "steps"; items: { id: string; name: string }[] }
  | { t: "text"; html: string }
  | { t: "image"; src: string; w?: number; h?: number; alt: string; caption: string }
  | { t: "gallery"; images: Img[]; caption: string }
  | { t: "textMedia"; html: string; mediaFirst: boolean; image: Img }
  | { t: "stats"; items: { n: string; label: string }[] }
  | { t: "video"; src: string; caption: string }
  | { t: "videos"; items: { title: string; src: string; w: number; h: number }[] };

export const BLOCKS: Record<"inprop" | "geofree" | "ckob", Block[]> = {
 "inprop": [
  {
   "t": "hero",
   "src": "/assets/inprop/9ofXEneo1VIvYlSS.png"
  },
  {
   "t": "meta",
   "items": [
    {
     "label": "My Role",
     "value": "Founding Product Lead · design &amp; strategy"
    },
    {
     "label": "Duration",
     "value": "May 2024 - Jan 2025"
    },
    {
     "label": "Tools",
     "value": "Adobe Photoshop, Figma, Miro"
    }
   ]
  },
  {
   "t": "text",
   "html": "<h3>My Contributions</h3> <p>As Founding Product Lead of InProp, an early-stage PropTech startup, I worked with the founders and developers on what to build and in what order. I ran the user research, scoped the MVP, took the product into pilots, and, as the only designer, also created the brand identity, UI, prototypes and design system.</p><h3>Design Challenge</h3> <p>The challenge was to turn stacks of paper-based property documents into a simple and easy-to-use digital platform. The design had to present AI-driven data in a clear way, helping homeowners and property managers access information quickly, reduce costs, improve sustainability, and make better decisions.</p>"
  },
  {
   "t": "snapshot",
   "headline": "InProp: a digital property file for newer buildings",
   "cards": [
    {
     "title": "Problem & opportunity",
     "html": "<h5>Problem &amp; opportunity</h5><p>Owners, asset managers and property managers often lack reliable data about their buildings. Documentation is paper-based, scattered and rarely updated, which makes repairs, modernisation and financing harder.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Who it is for",
     "html": "<h5>Who it is for</h5><p>Property managers, asset managers and homeowners. First focus: new builds and buildings up to 10 years old, where planning and as-built data already exist.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Evidence",
     "html": "<h5>Evidence</h5><ul><li>5 user interviews</li><li>5 pilots with 10 users and a partner company (anonymised)</li><li>Competitor and workflow research</li><li>Usability testing with the target audience</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Key insights",
     "html": "<h5>Key insights</h5><ul><li>Paper-based systems are slow and error-prone</li><li>No central system connects data across documents</li><li>Missing real-time data weakens valuation and sustainability decisions</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Product decisions",
     "html": "<h5>Product decisions</h5><ul><li><strong>Segment first:</strong> newer buildings, where digital planning data can be linked to as-built data</li><li><strong>Older buildings later:</strong> retrospective surveying through partners, plus manual entry of the little data available</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Outcome",
     "html": "<h5>Outcome</h5><p>Selected for TU Berlin StarTUps 2024 and the Berlin Startup Scholarship. Took the product to pilots with 10 users.</p>",
     "cls": "pm-card"
    }
   ]
  },
  {
   "t": "text",
   "html": "<h3>User Research &amp; Insights</h3> <p><span class=\"h4\">Understanding the Problem</span><br> To create an effective solution, it was essential to first understand the challenges property managers and homeowners face. This phase involved gathering insights to inform our design and ensure the product would meet real needs.</p><h4><strong>Key Research Methods</strong></h4> <ul><li><p><strong>Stakeholder Interviews</strong><br>Engaged with property managers, asset managers, and homeowners to understand their frustrations with current workflows. Through these interviews, common pain points emerged, such as the inefficiency of paper-based systems and lack of integrated data.</p></li> <li><p><strong>Competitive Analysis</strong><br>Reviewed competitors' platforms to identify features that worked well, as well as gaps where InProp could offer a more streamlined, user-friendly experience.</p></li> <li><p><strong>User Research</strong><br>Conducted user research into current property management workflows to better understand the complexity of managing and organizing building documentation. The research revealed that many tasks were slow, error-prone, and unnecessarily time-consuming.</p></li></ul> <h4><strong>Main Pain Points</strong></h4> <ul><li><p>Paper-based systems are inefficient and lead to slow processes, often resulting in errors.</p></li> <li><p>There is no central system to connect data across different documents, causing disorganization and making data hard to access.</p></li> <li><p>The lack of real-time updates and comprehensive data impacts property valuation accuracy and sustainability decisions</p></li></ul>"
  },
  {
   "t": "text",
   "html": "<h3>Wireframing &amp; UI Design</h3> <p>Based on research insights, I designed wireframes to define the platform's structure, flow, and features. Through multiple iterations, I refined the UI screens, ensuring a smooth and intuitive user experience</p>"
  },
  {
   "t": "image",
   "src": "/assets/inprop/gallery.webp",
   "caption": "Some high-fidelity Wireframes screens",
   "alt": "InProp: Some high-fidelity Wireframes screens"
  },
  {
   "t": "text",
   "html": "<h3>Usability Testing</h3> <p>Conducted testing with the target audience to gather feedback on key features and functionality. Based on their input, made minor adjustments to improve the user experience, ensuring the platform was intuitive and aligned with user needs</p>"
  },
  {
   "t": "textMedia",
   "html": "<h3>Logo &amp; Brand Identity Design</h3> <p>Building on research insights, I developed several logo concepts for InProp. The final design combines property and technology in a clean, modern style. The \"I\" is shaped like a building, symbolizing the properties managed, while the \"N\" represents the flow of data. The windows in the logo reflect transparency, activity, and the dynamic nature of properties.</p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/inprop/uBnY7SZEqE02W7Jz.png",
    "alt": "InProp: Logo & Brand Identity Design"
   }
  },
  {
   "t": "textMedia",
   "html": "<h3>Visual Style Guide</h3> <p>A cohesive color palette was designed to reflect InProp's values of trust, innovation, and growth. Deep lavender symbolizes trust, while soft green adds a modern touch. Poppins for headings and Roboto for body text ensure a friendly, professional, and user-friendly design</p>",
   "mediaFirst": true,
   "image": {
    "src": "/assets/inprop/48hD2fv8gs9T2nye.webp",
    "alt": "InProp: Visual Style Guide"
   }
  },
  {
   "t": "text",
   "html": "<h3>Landing Page Design</h3> <p>I designed the landing page to highlight InProp's key features, using clear text and easy navigation to provide a smooth, user-friendly experience that encourages user engagement</p>"
  },
  {
   "t": "image",
   "src": "/assets/inprop/landing.webp",
   "caption": "",
   "alt": "InProp: Landing Page Design"
  },
  {
   "t": "text",
   "html": "<h3>Learnings</h3> <p>Building InProp taught me to start from the riskiest assumption and test it with real users before building more. Interviews and pilots kept the scope small and the product useful. On the design side, I built a brand identity and design system from scratch and simplified complex property data into a platform that supports clearer decisions</p>"
  }
 ],
 "geofree": [
  {
   "t": "hero",
   "src": "/assets/geofree/FKYGQVtiTtXFcZxL_1.webp"
  },
  {
   "t": "meta",
   "items": [
    {
     "label": "My Role",
     "value": "UX designer · product discovery"
    },
    {
     "label": "Duration",
     "value": "2 months"
    },
    {
     "label": "Tools",
     "value": "Figma, Miro, Canva"
    },
    {
     "label": "Design Team",
     "value": "3 Members"
    }
   ]
  },
  {
   "t": "intro",
   "html": "In the Techlabs UX Design Program I worked with a multidisciplinary team of designers, developers and data scientists. I ran the discovery work (competitor analysis, interviews, synthesis) and the usability tests that decided what we changed before finalising the design."
  },
  {
   "t": "snapshot",
   "headline": "GeoFree: from a street-waste problem to a tested product concept",
   "cards": [
    {
     "title": "Problem & opportunity",
     "html": "<h5>Problem &amp; opportunity</h5><p>Useful free items on Berlin's streets are only found by people who happen to be in the right place at the right time, so good items become waste.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Who it is for",
     "html": "<h5>Who it is for</h5><p>Environmentally minded Berliners who give away or pick up items. Benchmarked against Kleinanzeigen, Facebook Marketplace and Free Your Stuff (SWOT).</p>",
     "cls": "pm-card"
    },
    {
     "title": "Evidence",
     "html": "<h5>Evidence</h5><ul><li>5 qualitative interviews + affinity mapping</li><li>Personas and journey map</li><li>6 moderated remote usability tests (ages 24-36, 3 tasks)</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Key insights",
     "html": "<h5>Key insights</h5><ul><li>Coordinating pick-up is hard and no-shows happen</li><li>Givers do not want to answer many questions</li><li>Safety of the pick-up place is a concern</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Product decisions",
     "html": "<h5>Product decisions</h5><ul><li><strong>MVP scope:</strong> map of donated items, post-an-item flow, mark-as-taken</li><li><strong>After testing:</strong> added similar items, easier map browsing and a status indicator on every item</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Outcome",
     "html": "<h5>Outcome</h5><p>A validated high-fidelity PWA prototype delivered inside the TechLabs UX program, with the usability findings turned into three prioritised fixes.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Metrics I would track if live",
     "html": "<span class=\"pm-tag\">hypothetical</span><h5>Metrics I would track if live</h5><ul><li>Items posted per week and share actually picked up</li><li>Time from posting to pick-up</li><li>No-show rate</li><li>Repeat givers and takers</li></ul>",
     "cls": "pm-card hypo wide"
    },
    {
     "title": "What I would do next",
     "html": "<h5>What I would do next</h5><ol><li>Test the cold-start risk: does one neighbourhood reach enough supply for the map to feel useful?</li><li>Prototype a lightweight pick-up confirmation to reduce no-shows.</li><li>Define success metrics before building anything beyond the MVP.</li></ol>",
     "cls": "pm-card wide"
    }
   ]
  },
  {
   "t": "title",
   "id": "section-8",
   "text": "Understanding the Problem"
  },
  {
   "t": "text",
   "html": "<h3>Competitive Analysis</h3> <p>I analyzed competitors like Kleinanzeigen, Facebook Marketplace, and, Free Your Stuff assessing their goals, advantages, strategies, and marketing tactics. Additionally, I conducted SWOT Analysis for deeper insights.</p>"
  },
  {
   "t": "gallery",
   "images": [
    {
     "src": "/assets/pV2wMtsapB4kF1ou.png",
     "w": 1024,
     "alt": "GeoFree: Competitive Analysis (1 of 3)"
    },
    {
     "src": "/assets/5i9cl1hTes5fvpVW.png",
     "w": 1024,
     "alt": "GeoFree: Competitive Analysis (2 of 3)"
    },
    {
     "src": "/assets/FqzWkUY5yH0fZ5oO.png",
     "w": 1024,
     "alt": "GeoFree: Competitive Analysis (3 of 3)"
    }
   ],
   "caption": ""
  },
  {
   "t": "text",
   "html": "<h3>Problem Statement:</h3> <p>Berlin's streets hide a wealth of useful objects, but accessing them requires being in the right place at the right time. Unfortunately, this means those who could benefit from these items are often unaware of their existence. As a result, the city grapples with an increasing accumulation of waste in its streets.</p>"
  },
  {
   "t": "text",
   "html": "<h3>Possible Solution</h3> <p>A Progressive Web App (PWA) that connects people who want to give away their unwanted items with those who need them. It features a map view of donated items, a post-item screen, and the ability to mark items as unavailable once they are taken. This app aims to reduce waste and promote sustainability in Berlin.</p>"
  },
  {
   "t": "title",
   "id": "section-6",
   "text": "Design Process"
  },
  {
   "t": "steps",
   "items": [
    {
     "id": "section-14",
     "name": "Empathize"
    },
    {
     "id": "section-21",
     "name": "Define"
    },
    {
     "id": "section-29",
     "name": "Ideate"
    },
    {
     "id": "section-37",
     "name": "Test"
    },
    {
     "id": "section-54",
     "name": "Prototype"
    }
   ]
  },
  {
   "t": "title",
   "id": "section-14",
   "text": "Empathize"
  },
  {
   "t": "text",
   "html": "<h3>User Interviews</h3> <p>I have conducted in-depth 5 qualitative interviews with environmentally conscious individuals and those passionate about reusing and recycling. These interviews provided valuable insights into the challenges of leaving and picking up free items from the streets.</p> <p><strong>Some of the main insights were:</strong></p> <p>\"The process of others coming to pick up items is difficult.\"</p> <p>\"I don't like to answer a lot of queries about the item I'm giving away.\"</p> <p>\"Sometimes the person scheduled to pick up the item doesn't show up.\"</p> <p>\"Safety is a concern, especially regarding the pickup place and the item itself.\"</p> <p></p>"
  },
  {
   "t": "text",
   "html": "<h3>Affinity Mapping</h3> <p>After conducting interviews, I organized the findings into an affinity diagram. By examining these insights, I gained a deeper understanding of the user's perspective, which helped the design process.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/OJgemoIg3WsCiqF7.webp",
   "w": 3871,
   "h": 1776,
   "caption": "",
   "alt": "GeoFree: Affinity Mapping"
  },
  {
   "t": "title",
   "id": "section-21",
   "text": "Define"
  },
  {
   "t": "text",
   "html": "<h3>User Personas</h3> <p>Developed a user persona based on research findings, allowing me to understand user challenges and opportunities better. They guided me as a constant reminder of my prospective users and played a crucial role in keeping their needs and preferences at the forefront of my design process.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/WuKaZAH0DnuQxV0b.webp",
   "caption": "",
   "alt": "GeoFree: User Personas"
  },
  {
   "t": "text",
   "html": "<h3>User Journey</h3> <p>User journey mapping allowed me to analyze the current user experience and identify opportunities for improvement. By addressing pain points and eliminating unnecessary steps, i enhanced the overall experience, leading to higher satisfaction and conversion rates.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/AVMtm3uoy2HOQoAE.webp",
   "w": 2244,
   "h": 1124,
   "caption": "",
   "alt": "GeoFree: User Journey"
  },
  {
   "t": "text",
   "html": "<h3>User flow</h3> <p>With a deep understanding of our user personas, I meticulously designed user flows that illuminate every step of their journey. These carefully crafted flows capture the user's actions and ensure seamless completion of tasks, enhancing the overall user experience.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/aBmYqnHQ7s9UoXNU.webp",
   "w": 21790,
   "h": 9828,
   "caption": "",
   "alt": "GeoFree: User flow"
  },
  {
   "t": "text",
   "html": "<h3>Sitemap</h3> <p>I developed a clear and organized site map to ensure easy navigation and improve the overall user experience. The site map helped me to structure the app and prioritize the most important features and pages.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/atNUO3AQpuKRUIzB.jpg",
   "w": 5056,
   "h": 3047,
   "caption": "",
   "alt": "GeoFree: Sitemap"
  },
  {
   "t": "title",
   "id": "section-29",
   "text": "Ideate"
  },
  {
   "t": "text",
   "html": "<h3>Wireframes</h3> <p>I began by sketching initial ideas and concepts, which were then translated into low-fidelity wireframes. From there, I progressed to mid-fidelity wireframes and ultimately created high-fidelity wireframes to finalize the design.</p>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/2ZR2tHgpQQ83erkv.webp",
   "w": 2012,
   "h": 856,
   "caption": "Listing screen",
   "alt": "GeoFree: Listing screen"
  },
  {
   "t": "image",
   "src": "/assets/geofree/PKo5Ivpou5plMfjJ1.webp",
   "w": 2952,
   "h": 856,
   "caption": "Some high-fidelity Wireframes screens",
   "alt": "GeoFree: Some high-fidelity Wireframes screens"
  },
  {
   "t": "text",
   "html": "<h2>Usability Testing</h2> As the Geofree design started solidifying and the high-fidelity prototype was ready, initiating usability testing was the right moment. The objective was to ensure that users could accomplish specified tasks and measure the time taken to complete these tasks.<br><br>I conducted the usability test with six participants, reflecting user personas, using a moderated remote approach.<br><br>Below are tasks given to users during the usability test: <ol><li>Search for a specific item (e.g., \"Children's toys\") in your locality.</li> <li>Post an item on Geofree, including filling out the item's details and location.</li> <li>Locate an item you've posted and try to edit the details.</li></ol>"
  },
  {
   "t": "stats",
   "items": [
    {
     "n": "6",
     "label": "participants"
    },
    {
     "n": "24-36",
     "label": "Age range"
    },
    {
     "n": "3",
     "label": "Tasks"
    },
    {
     "n": "20",
     "label": "Mins each"
    }
   ]
  },
  {
   "t": "textMedia",
   "html": "<h3>Test Results</h3> <p>During the usability testing of Geofree, several key findings and insights were gathered from the participants' experiences. Here are the highlights of the test results</p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/geofree/d5Pl45TxWC1BydOT.png",
    "w": 2430,
    "h": 1139,
    "alt": "GeoFree: Test Results"
   }
  },
  {
   "t": "text",
   "html": "<h2>Refining the Design</h2> <p>By summarizing the test results, I have identified the major issues that need to be addressed to optimize the platform.</p>"
  },
  {
   "t": "textMedia",
   "html": "<h3>Issue 1</h3> <p>Participants have expressed an interest in seeing other similar items.<br><br><strong>Suggested change:</strong><br>I have added other interesting options to provide users with additional choices and potential alternatives.</p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/geofree/VROFe3jCnMJcnAGR.webp",
    "w": 930,
    "h": 856,
    "alt": "GeoFree: Issue 1"
   }
  },
  {
   "t": "textMedia",
   "html": "<h3>Issue 2</h3> <p>Participants have expressed a desire to see the available items in a map view.<br><br><strong>Suggested change:</strong><br>Implemented a map view feature that allows users to easily browse and locate items in their vicinity.<br></p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/geofree/qO3BXG32OyUtAseq.png",
    "w": 930,
    "h": 856,
    "alt": "GeoFree: Issue 2"
   }
  },
  {
   "t": "textMedia",
   "html": "<h3>Issue 3</h3> <p>Participants have suggested the inclusion of a status indicator on each item. <br><br><strong>Suggested change:</strong><br>I added a status indicator for each item to indicate its availability or if it has already been taken. This addition provides users with quick visibility into the status of items without the need to click on each one individually.</p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/geofree/gsWoYmiNdo3Opf8f.png",
    "w": 930,
    "h": 856,
    "alt": "GeoFree: Issue 3"
   }
  },
  {
   "t": "text",
   "html": "<h2>Style Guide</h2>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/A7CIxcL0NmyqlpPG.png",
   "w": 2276,
   "h": 2135,
   "caption": "",
   "alt": "GeoFree: Style Guide"
  },
  {
   "t": "text",
   "html": "<h2>Final Design</h2>"
  },
  {
   "t": "image",
   "src": "/assets/geofree/final.webp",
   "w": 4450,
   "h": 3010,
   "caption": "",
   "alt": "GeoFree: Final Design"
  },
  {
   "t": "title",
   "id": "section-54",
   "text": "Prototype"
  },
  {
   "t": "videos",
   "items": [
    {
     "title": "Give Away Item",
     "src": "https://www.youtube-nocookie.com/embed/BM5CqZbFvSU",
     "w": 315,
     "h": 560
    },
    {
     "title": "Take an Item",
     "src": "https://www.youtube-nocookie.com/embed/fCaYR5K9UGA",
     "w": 315,
     "h": 560
    }
   ]
  },
  {
   "t": "text",
   "html": "<h3>Summary</h3> <p>GeoFree taught me to let evidence set the roadmap. Five interviews showed that coordination and trust, not just discovery, were the real problems. Six usability tests then turned vague feedback into three concrete, prioritised changes. If I took it further as a product manager, I would validate supply density in one neighbourhood first and define success metrics before adding features.</p> <h3>Intuitive design happens when <span>current knowledge</span> is the same as the <span>target knowledge.</span></h3> <h4>—Jared Spool</h4>"
  }
 ],
 "ckob": [
  {
   "t": "hero",
   "src": "/assets/CKOB/rzzJTaycXqalwaS4.webp"
  },
  {
   "t": "meta",
   "items": [
    {
     "label": "My Role",
     "value": "UX designer · product discovery"
    },
    {
     "label": "Duration",
     "value": "2 months"
    },
    {
     "label": "Tools",
     "value": "Figma, Miro, Canva"
    }
   ]
  },
  {
   "t": "intro",
   "html": "In the Redi School design program I owned this project end to end as a solo contributor: framing the problem, researching users and competitors, deciding what to change and what to keep, and validating the result with usability tests."
  },
  {
   "t": "snapshot",
   "headline": "Creative Kids of Berlin: removing friction from workshop sign-up",
   "cards": [
    {
     "title": "Problem & opportunity",
     "html": "<h5>Problem &amp; opportunity</h5><p>Parents struggle to find workshop details and register, because registration was paper-based and information was scattered across the site.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Who it is for",
     "html": "<h5>Who it is for</h5><p>Parents looking for enriching workshops for their children, and creative young adults. Benchmarked against ArtNuts, Urban Art Kids and Little Art (SWOT).</p>",
     "cls": "pm-card"
    },
    {
     "title": "Evidence",
     "html": "<h5>Evidence</h5><ul><li>8 remote user interviews</li><li>Persona, journey map and user flows</li><li>6 moderated remote usability tests (ages 28-40, 3 tasks)</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Key insights",
     "html": "<h5>Key insights</h5><ul><li>The homepage confused first-time visitors</li><li>Paper-only registration felt old-fashioned</li><li>Schedules and availability were hard to find</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Product decisions",
     "html": "<h5>Product decisions</h5><ul><li><strong>Online registration</strong> replaces paper forms</li><li><strong>One Workshops page</strong> with schedule and details together</li><li><strong>Simpler navigation:</strong> Home, Workshops, About, Contact; About merged with the concept page</li><li>Instagram added to Contact</li></ul>",
     "cls": "pm-card"
    },
    {
     "title": "Outcome",
     "html": "<h5>Outcome</h5><p>Testers reported easier navigation, a simpler registration flow and clearer information. Results were qualitative; the redesign was delivered as a prototype in the Redi School program.</p>",
     "cls": "pm-card"
    },
    {
     "title": "Metrics I would track if live",
     "html": "<span class=\"pm-tag\">hypothetical</span><h5>Metrics I would track if live</h5><ul><li>Registration completion rate and drop-off step</li><li>Workshops booked per month</li><li>Time to find a workshop's schedule</li><li>Support emails about sign-up</li></ul>",
     "cls": "pm-card hypo wide"
    },
    {
     "title": "What I would do next",
     "html": "<h5>What I would do next</h5><ol><li>Validate payment and capacity-management needs with the organiser before building them.</li><li>Instrument the registration funnel to find the biggest drop-off.</li><li>A/B test the new Workshops page against the old structure.</li></ol>",
     "cls": "pm-card wide"
    }
   ]
  },
  {
   "t": "text",
   "html": "<h3>Problem Statement:</h3> <p>\"Parents seeking engaging and enriching workshops for their children face challenges in inputting their preferences and accessing online registration, resulting in a cumbersome and inefficient user experience.\"</p>"
  },
  {
   "t": "text",
   "html": "<h3>Competitive Analysis</h3> <p>I initiated the process with thorough competitive research, focusing on workshop providers in Berlin, aiming to grasp their offerings. Additionally, I performed a SWOT analysis for three Berlin-based art apps: \"ArtNuts,\" \"Urban Art Kids,\" and \"Little Art.</p>"
  },
  {
   "t": "gallery",
   "images": [
    {
     "src": "/assets/CKOB/fOefZ1gSGPUvCOT3.jpg",
     "w": 1024,
     "alt": "Creative Kids of Berlin: Competitive Analysis (1 of 3)"
    },
    {
     "src": "/assets/CKOB/V4KLdETGVwhN8MWS.png",
     "w": 1024,
     "alt": "Creative Kids of Berlin: Competitive Analysis (2 of 3)"
    },
    {
     "src": "/assets/CKOB/Crans1ywPLLIllGg.jpg",
     "w": 1024,
     "alt": "Creative Kids of Berlin: Competitive Analysis (3 of 3)"
    }
   ],
   "caption": ""
  },
  {
   "t": "textMedia",
   "html": "<h3>User Interviews</h3> <p>I conducted insightful interviews with 8 individuals remotely who expressed keen interest in workshops for themselves or their children. These findings provided an ongoing reference point that greatly influenced my design journey.<br><br><strong>Some of the main insights were:</strong></p> <p>\"The homepage layout confused me during my first visit.\"</p> <p>\"Found the paper-only registration process old-fashioned and inconvenient.\"</p> <p>\"Hard time locating workshop specifics, schedules, and availability.\"</p>",
   "mediaFirst": false,
   "image": {
    "src": "/assets/CKOB/6NPKYzcrfPbyYtGh.png",
    "w": 1539,
    "h": 1032,
    "alt": "Creative Kids of Berlin: User Interviews"
   }
  },
  {
   "t": "text",
   "html": "<h3><strong>User Persona &amp; User Journey</strong></h3> <p>To gain a deeper understanding of the user's needs and preferences, I developed a comprehensive user persona and mapped out their journey. This allowed me to identify their pain points and uncover potential opportunities for improvement.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/yNoil4dRPTutKqni.jpg",
   "w": 832,
   "h": 625,
   "caption": "",
   "alt": "Creative Kids of Berlin: User Persona & User Journey"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/2wXmNuSvFPJb8cgP.png",
   "w": 1679,
   "h": 1297,
   "caption": "",
   "alt": "Creative Kids of Berlin: User Persona & User Journey"
  },
  {
   "t": "text",
   "html": "<h3>Possible Solution</h3> <p><br>The solution is to create a visually appealing and user-friendly website that offers online registration and provides clear information about workshops. By enhancing user engagement and accessibility through intuitive design and seamless navigation, the website will empower parents to easily explore, select, and register for workshops that meet their children's needs and interests.</p>"
  },
  {
   "t": "text",
   "html": "<h3>User flow</h3> <p>Based on the key objectives of persona, I created a user flow that allows users to navigate through the website to accomplish their goals.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/27XyRpPtWSQK0oaH.png",
   "w": 2002,
   "h": 1360,
   "caption": "",
   "alt": "Creative Kids of Berlin: User flow"
  },
  {
   "t": "text",
   "html": "<h3><strong>Site Map</strong></h3> <p>I created a concise sitemap consisting of four main pages: Home, Workshops, About, and Contact form. This intuitive structure enables users to easily navigate and locate the information they need within the website.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/BPPpk4VY1tH7snlY.png",
   "w": 1910,
   "h": 1220,
   "caption": "",
   "alt": "Creative Kids of Berlin: Site Map"
  },
  {
   "t": "text",
   "html": "<h3>Wireframes</h3> <p>I have created low-fidelity wireframes based on initial ideas and details. When the structure of content and functionality was in place, I moved on to the mid-fidelity Wireframes followed by high-fidelity wireframes.</p> <p>After ideating and generating multiple concept sketches, I proceeded to develop low-fidelity wireframes to further refine the design. These wireframes provided a Basic structure for the content and functionality. Then, I progressed to mid-fidelity wireframes, adding more details and elements. Finally, I created high-fidelity wireframes to capture the final visual design and user interface of the Project.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/sAflNRYtEwv7s5TE.webp",
   "w": 11429,
   "h": 5905,
   "caption": "Home Page",
   "alt": "Creative Kids of Berlin: Home Page"
  },
  {
   "t": "text",
   "html": "<h2><strong>Re-Design</strong></h2>"
  },
  {
   "t": "text",
   "html": "<h4><strong>Before/After - Home Page</strong></h4> <p>Before the redesign, the homepage was perplexing and lacked a clear starting point. After the redesign, it presents a concise format that highlights the website's purpose and the variety of workshops offered.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/lxSCqNmH1tWfNV2K.webp",
   "w": 4324,
   "h": 4611,
   "caption": "",
   "alt": "Creative Kids of Berlin: Before/After - Home Page"
  },
  {
   "t": "text",
   "html": "<h4><strong>Before/After - Workshop Page</strong></h4> <p>Previously, the workshop page only displayed weekly workshops, while vacation and parent-child workshops were on separate pages. In the redesign, I unified all workshops onto a single page. This enhancement simplifies the user experience, allowing visitors to easily explore and choose from various workshop options, thus facilitating informed selections.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/DeQnkQfOK4ASOwpA.webp",
   "w": 4425,
   "h": 6999,
   "caption": "",
   "alt": "Creative Kids of Berlin: Before/After - Workshop Page"
  },
  {
   "t": "text",
   "html": "<h4><strong>Before/After - Registration Page</strong></h4> <p>Recognizing the limitation of relying solely on paper-based registration forms and the absence of an online option, I implemented an online registration form. This deliberate enhancement was designed to maximize convenience and effectively address the identified user concern.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/KVdphMP47fA35Imr.webp",
   "w": 4321,
   "h": 2921,
   "caption": "",
   "alt": "Creative Kids of Berlin: Before/After - Registration Page"
  },
  {
   "t": "text",
   "html": "<h4><strong>Before/After - About Page</strong></h4> <p>I integrated their concept and \"About\" information into a single page, facilitating a comprehensive understanding of their design philosophy, ideology, and founding journey for users.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/SJpseNlVx6kgwfKm.webp",
   "w": 4043,
   "h": 4132,
   "caption": "",
   "alt": "Creative Kids of Berlin: Before/After - About Page"
  },
  {
   "t": "text",
   "html": "<h4><strong>Before/After - Contact Page</strong></h4> <p>I modified the contact form and incorporated their Instagram profile, aiming to expand their online presence and enhance visibility. This adjustment increases the potential for attracting attention and facilitating workshop bookings.</p>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/ppCMduJN8pykehVn.webp",
   "w": 4389,
   "h": 3933,
   "caption": "",
   "alt": "Creative Kids of Berlin: Before/After - Contact Page"
  },
  {
   "t": "text",
   "html": "<h3>Usability Testing</h3> <p>After redesigning the Creative Kids of Berlin website, a usability testing phase was conducted to assess the effectiveness of the changes made and gather feedback from users. The objective was to ensure that the redesigned website addressed the usability issues identified earlier and provided an improved user experience.</p> <p>Six participants, representing both parents seeking children's workshops and creative-minded young adults, were selected for the moderated remote usability test. They were given tasks to evaluate the website's effectiveness:</p> <ol><li><p>Choose and register for a summer workshop suitable for an 8-year-old.</p></li> <li><p>Find additional details about a specific workshop and explore contact options.</p></li> <li><p>Reserve a weekly workshop on a Thursday, conducted in German, catering to a 12-year-old's interests.</p></li></ol>"
  },
  {
   "t": "stats",
   "items": [
    {
     "n": "6",
     "label": "participants"
    },
    {
     "n": "28-40",
     "label": "Age range"
    },
    {
     "n": "3",
     "label": "Tasks"
    },
    {
     "n": "20",
     "label": "Mins each"
    }
   ]
  },
  {
   "t": "text",
   "html": "<h3>Test Results</h3> <ul><li><p><strong>Improved Navigation</strong>: Participants found workshops more easily due to enhanced labels and categories.</p></li> <li><p><strong>Streamlined Registration</strong>: The user-friendly online registration system simplified the process.</p></li> <li><p><strong>Enhanced Information</strong>: Detailed workshop information, including schedules and pricing, was appreciated.</p></li> <li><p><strong>Favorable Visual Design</strong>: The visually engaging design received positive feedback.</p></li> <li><p><strong>Efficient Online Interaction</strong>: Online registration and payment options were well-received for their convenience.</p></li></ul>"
  },
  {
   "t": "text",
   "html": "<h3>Style Guide</h3>"
  },
  {
   "t": "image",
   "src": "/assets/CKOB/CokHn3NbJpTeEB0t.webp",
   "w": 4649,
   "h": 4932,
   "caption": "",
   "alt": "Creative Kids of Berlin: Style Guide"
  },
  {
   "t": "text",
   "html": "<h3><strong>Prototype</strong></h3>"
  },
  {
   "t": "video",
   "src": "https://www.youtube-nocookie.com/embed/htBZQ13trY4?autoplay=0&mute=0&loop=0",
   "caption": ""
  },
  {
   "t": "text",
   "html": "<h3>Summary</h3> <p>The biggest lesson was to start from the user's goal (register for a workshop) and cut everything that got in the way. Eight interviews pointed to the same few friction points, so prioritising was straightforward: online registration first, then clearer navigation and information. As a product manager I would now add funnel metrics to prove the impact after launch.</p>"
  }
 ]
};
