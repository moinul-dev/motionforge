/* MotionForge library data. Free prompts are public; Pro prompt texts are stored server-side and released only with a valid unlock code. */
window.MF_PROMPTS = [
 {
  "id": "obsidian-atelier",
  "name": "Obsidian Atelier",
  "category": "Agency",
  "free": true,
  "tagline": "A cinematic agency homepage that sells taste before services.",
  "palette": {
   "bg": "#0B0B0F",
   "accent": "#C8FF3D",
   "accent2": "#7C5CFF",
   "ink": "#F4F1EA"
  },
  "style": "dark cinematic",
  "layout": "center",
  "motion": [
   "Split-letter hero reveal",
   "Magnetic CTA buttons",
   "Parallax case-study cards"
  ],
  "prompt": "Build a premium animated website for “Obsidian Atelier” (agency) for founders and marketing leads comparing agencies. Feel: dark cinematic. Tagline: “A cinematic agency homepage that sells taste before services.” Bespoke, not template-like.\n\nLayout: center hero — an oversized two-line headline ('We make brands impossible to ignore') over a dimmed showreel still, with a lime pill CTA and a thin client-logo strip pinned to the bottom edge. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nType and colour: Fraunces for display headlines paired with Inter for UI text. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #0B0B0F, accent #C8FF3D (CTAs/highlights only), accent2 #7C5CFF (badges/charts/underlines, sparingly), ink #F4F1EA. Check WCAG AA.\n\nSections in order: (1) Selected Work — three large case cards with industry, year and result metric. (2) Capabilities — numbered accordion rows for brand, web, motion and campaigns. (3) Process — four-step horizontal timeline from audit to launch. (4) Testimonials — one big quote at a time with client portrait. (5) Contact — huge footer CTA with email and booking link. Footer with contact, socials, copyright.\n\nMotion: split-letter hero reveal on load (700ms ease-out); magnetic cta buttons on scroll/hover; parallax case-study cards as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSignature component: a cursor-following lime dot that expands into a 'View case' label over project cards. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: moody studio photography, grain overlay and cropped editorial portraits; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: one self-contained HTML file, embedded CSS + vanilla JS, CSS/SVG visuals only. Do not: no stock handshake photos, no purple-blue gradient blobs, no generic 'digital solutions' copy. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "paperplane-studio",
  "name": "Paperplane Studio",
  "category": "Agency",
  "free": false,
  "tagline": "Warm, editorial and playful — a small studio with big-paper energy.",
  "palette": {
   "bg": "#FFF6E9",
   "accent": "#FF5C38",
   "accent2": "#1D6F5F",
   "ink": "#201713"
  },
  "style": "warm editorial playful",
  "layout": "editorial",
  "motion": [
   "Paper-plane SVG flight path",
   "Torn-edge section dividers",
   "Sticker-style badge wiggle"
  ]
 },
 {
  "id": "northlight-collective",
  "name": "Northlight Collective",
  "category": "Agency",
  "free": false,
  "tagline": "Quiet Scandinavian minimalism with aurora-light accents.",
  "palette": {
   "bg": "#F2F5F3",
   "accent": "#2E7D6B",
   "accent2": "#F2C14E",
   "ink": "#14201C"
  },
  "style": "scandinavian minimal",
  "layout": "stacked",
  "motion": [
   "Aurora gradient drift",
   "Line-drawn icon animation",
   "Soft fade-up reveals"
  ]
 },
 {
  "id": "pulseboard",
  "name": "Pulseboard",
  "category": "SaaS",
  "free": true,
  "tagline": "A live-analytics dashboard hero that proves the product in five seconds.",
  "palette": {
   "bg": "#0E1420",
   "accent": "#38E1C6",
   "accent2": "#FFB84D",
   "ink": "#EAF2F8"
  },
  "style": "dark product dashboard",
  "layout": "dashboard",
  "motion": [
   "Animated KPI counters",
   "Live chart line drawing",
   "Ticker marquee of events"
  ],
  "prompt": "Build a premium animated website for “Pulseboard” (saas) for operations teams evaluating analytics tools. Feel: dark product dashboard. Tagline: “A live-analytics dashboard hero that proves the product in five seconds.” Bespoke, not template-like.\n\nMotion: animated kpi counters on load (700ms ease-out); live chart line drawing on scroll/hover; ticker marquee of events as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nLayout: dashboard hero — a dashboard mockup as the hero itself: KPI cards on top, an animated revenue line chart, and a right rail of live events ticking in. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nType and colour: Space Grotesk for numbers and headings, Inter for interface text. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #0E1420, accent #38E1C6 (CTAs/highlights only), accent2 #FFB84D (badges/charts/underlines, sparingly), ink #EAF2F8. Check WCAG AA.\n\nSignature component: a 'live demo' toggle that switches the dashboard between calm and spike data. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: crisp UI screenshots only; no people photos, no abstract 3D shapes; alt text + lazy-loading.\n\nSections in order: (1) Logo Cloud — muted customer wordmarks. (2) Feature Bento — six cells mixing mini-charts and copy. (3) Workflow — three steps with connecting animated line. (4) Pricing — monthly/yearly toggle with highlighted Pro tier. (5) FAQ — accordion plus support CTA. Footer with contact, socials, copyright.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: React + Tailwind, components for Nav/Hero/sections/Footer, useInView hook for reveals. Do not: no fake 'AI-powered' claims, no pricing without a yearly discount note. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "loopwise",
  "name": "Loopwise",
  "category": "SaaS",
  "free": false,
  "tagline": "Friendly automation software with looping, springy motion.",
  "palette": {
   "bg": "#FFF9F0",
   "accent": "#6C4CF1",
   "accent2": "#FF8A3D",
   "ink": "#1E1B2E"
  },
  "style": "bright friendly SaaS",
  "layout": "center",
  "motion": [
   "Springy card entrances",
   "Looping workflow diagram",
   "Confetti micro-burst on CTA"
  ]
 },
 {
  "id": "deskflow-os",
  "name": "Deskflow OS",
  "category": "SaaS",
  "free": false,
  "tagline": "A calm productivity OS landing page, split hero, zero clutter.",
  "palette": {
   "bg": "#F6F7F9",
   "accent": "#2563EB",
   "accent2": "#10B981",
   "ink": "#111827"
  },
  "style": "clean productivity",
  "layout": "split",
  "motion": [
   "Split hero slide-in",
   "Keyboard shortcut hints",
   "Task card drag demo"
  ]
 },
 {
  "id": "still-moving",
  "name": "Still / Moving",
  "category": "Portfolio",
  "free": true,
  "tagline": "A photographer's portfolio where images breathe and drift.",
  "palette": {
   "bg": "#111111",
   "accent": "#E8DCC8",
   "accent2": "#B3543F",
   "ink": "#F7F3EC"
  },
  "style": "dark editorial photography",
  "layout": "editorial",
  "motion": [
   "Slow Ken Burns pans",
   "Image reveal masks",
   "Horizontal gallery scroll"
  ],
  "prompt": "Build a premium animated website for “Still / Moving” (portfolio) for galleries, editors and couples booking shoots. Feel: dark editorial photography. Tagline: “A photographer's portfolio where images breathe and drift.” Bespoke, not template-like.\n\nLayout: editorial hero — a full-bleed portrait with the photographer's name split across two corners and a vertical 'scroll' indicator. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nMotion: slow ken burns pans on load (700ms ease-out); image reveal masks on scroll/hover; horizontal gallery scroll as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSections in order: (1) Selected Series — horizontal scroll strip of three photo essays. (2) About — portrait plus short first-person bio. (3) Exhibitions — dated list with venues. (4) Prints — shop grid with sizes and prices. (5) Booking — enquiry form with date picker. Footer with contact, socials, copyright.\n\nType and colour: Cormorant Garamond italic accents with Archivo for captions. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #111111, accent #E8DCC8 (CTAs/highlights only), accent2 #B3543F (badges/charts/underlines, sparingly), ink #F7F3EC. Check WCAG AA.\n\nSignature component: hovering a series title swaps the hero image with a masked wipe. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: large-format portrait and landscape photography, muted film tones; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: one self-contained HTML file, embedded CSS + vanilla JS, CSS/SVG visuals only. Do not: no watermark overlays, no Instagram grid embed, no autoplay music. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "type-and-timber",
  "name": "Type & Timber",
  "category": "Portfolio",
  "free": false,
  "tagline": "A brand designer's portfolio built like a printed specimen book.",
  "palette": {
   "bg": "#F4EFE6",
   "accent": "#8A4B2A",
   "accent2": "#2F5233",
   "ink": "#221C15"
  },
  "style": "print specimen editorial",
  "layout": "editorial",
  "motion": [
   "Type scale scroll morph",
   "Ink-bleed hover states",
   "Page-number folio marks"
  ]
 },
 {
  "id": "neon-sketchbook",
  "name": "Neon Sketchbook",
  "category": "Portfolio",
  "free": false,
  "tagline": "An illustrator's loud, sticker-covered digital sketchbook.",
  "palette": {
   "bg": "#0D0D17",
   "accent": "#FF2E88",
   "accent2": "#00E5FF",
   "ink": "#FFFFFF"
  },
  "style": "neon pop illustration",
  "layout": "stacked",
  "motion": [
   "Doodle draw-on animations",
   "Sticker peel hover",
   "Marquee of character heads"
  ]
 },
 {
  "id": "velvet-ledger",
  "name": "Velvet Ledger",
  "category": "Fintech",
  "free": true,
  "tagline": "Private-banking elegance for a modern money app.",
  "palette": {
   "bg": "#0C1A17",
   "accent": "#C9A96A",
   "accent2": "#3E7C59",
   "ink": "#F1EAD9"
  },
  "style": "dark luxury fintech",
  "layout": "split",
  "motion": [
   "Gold line chart draw",
   "Card tilt on mouse move",
   "Number counters in serif"
  ],
  "prompt": "Build a premium animated website for “Velvet Ledger” (fintech) for affluent savers who distrust flashy fintech. Feel: dark luxury fintech. Tagline: “Private-banking elegance for a modern money app.” Bespoke, not template-like.\n\nType and colour: Fraunces for numerals and headlines, Inter for product UI. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #0C1A17, accent #C9A96A (CTAs/highlights only), accent2 #3E7C59 (badges/charts/underlines, sparingly), ink #F1EAD9. Check WCAG AA.\n\nLayout: split hero — split hero: serif promise on the left, a tilting metal card visual with balance preview on the right. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nMotion: gold line chart draw on load (700ms ease-out); card tilt on mouse move on scroll/hover; number counters in serif as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSections in order: (1) Accounts — tier cards (Essential, Private, Family). (2) Invest — allocation donut with animated segments. (3) Security — shield details, biometrics and insurance notes. (4) Stories — client quotes with net-worth-neutral language. (5) App Download — QR code plus store badges. Footer with contact, socials, copyright.\n\nSignature component: a balance privacy toggle that blurs amounts with a velvet-like fade. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: dark green leather textures, brushed metal card renders, soft window light; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: React + Tailwind, components for Nav/Hero/sections/Footer, useInView hook for reveals. Do not: no crypto hype language, no rocket emojis, no guaranteed-return claims. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "mint-meridian",
  "name": "Mint Meridian",
  "category": "Fintech",
  "free": false,
  "tagline": "Fresh, transparent banking for freelancers across borders.",
  "palette": {
   "bg": "#EFFBF4",
   "accent": "#00A86B",
   "accent2": "#FFC24B",
   "ink": "#0B2E22"
  },
  "style": "fresh transparent fintech",
  "layout": "center",
  "motion": [
   "Currency converter widget",
   "Fee comparison bars",
   "Coin-drop micro animation"
  ]
 },
 {
  "id": "harborpay",
  "name": "Harborpay",
  "category": "Fintech",
  "free": false,
  "tagline": "Trust-first payments infrastructure with a harbour-steady feel.",
  "palette": {
   "bg": "#0A2540",
   "accent": "#2EA6FF",
   "accent2": "#7EE0C3",
   "ink": "#E6F0F8"
  },
  "style": "trustworthy infrastructure",
  "layout": "dashboard",
  "motion": [
   "Transaction flow animation",
   "Uptime status pulse",
   "API code typing effect"
  ]
 },
 {
  "id": "ember-and-oak",
  "name": "Ember & Oak",
  "category": "Restaurant",
  "free": true,
  "tagline": "Fire-cooked fine dining, cinematic and mouth-watering.",
  "palette": {
   "bg": "#140D0A",
   "accent": "#E4572E",
   "accent2": "#D9A441",
   "ink": "#F6E8DA"
  },
  "style": "dark cinematic dining",
  "layout": "center",
  "motion": [
   "Ember particle drift",
   "Menu item reveal stagger",
   "Slow zoom hero dish"
  ],
  "prompt": "Build a premium animated website for “Ember & Oak” (restaurant) for diners booking a special-occasion table. Feel: dark cinematic dining. Tagline: “Fire-cooked fine dining, cinematic and mouth-watering.” Bespoke, not template-like.\n\nLayout: center hero — centered restaurant name over a slow-zooming flame-grilled dish, reservation CTA and opening hours beneath. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nType and colour: Cormorant Garamond display with Jost for menu text. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #140D0A, accent #E4572E (CTAs/highlights only), accent2 #D9A441 (badges/charts/underlines, sparingly), ink #F6E8DA. Check WCAG AA.\n\nSections in order: (1) Menu — tasting and à la carte tabs with prices. (2) Chef — portrait and short philosophy. (3) Gallery — masonry of dishes and interior. (4) Private Dining — capacity and enquiry form. (5) Visit — map, hours, parking notes. Footer with contact, socials, copyright.\n\nMotion: ember particle drift on load (700ms ease-out); menu item reveal stagger on scroll/hover; slow zoom hero dish as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSignature component: ember particles that rise and fade, disabled under reduced-motion. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: charcoal, flame and plated-dish photography with shallow depth of field; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: one self-contained HTML file, embedded CSS + vanilla JS, CSS/SVG visuals only. Do not: no clip-art flames, no PDF-only menu, no autoplaying sizzle audio. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "saffron-alley",
  "name": "Saffron Alley",
  "category": "Restaurant",
  "free": false,
  "tagline": "A vibrant street-food hall site bursting with colour and steam.",
  "palette": {
   "bg": "#FFF3E0",
   "accent": "#E65100",
   "accent2": "#6A1B9A",
   "ink": "#2B1608"
  },
  "style": "vibrant street food",
  "layout": "editorial",
  "motion": [
   "Steam curl animations",
   "Ticker of today's specials",
   "Card flip for stall menus"
  ]
 },
 {
  "id": "nonnas-window",
  "name": "Nonna's Window",
  "category": "Restaurant",
  "free": false,
  "tagline": "A family trattoria site that feels like Sunday at grandma's.",
  "palette": {
   "bg": "#FBF3E4",
   "accent": "#B23A2E",
   "accent2": "#5F7A3A",
   "ink": "#33241A"
  },
  "style": "rustic family trattoria",
  "layout": "stacked",
  "motion": [
   "Recipe card slide-up",
   "Handwritten note reveal",
   "Olive branch divider draw"
  ]
 },
 {
  "id": "iron-bloom",
  "name": "Iron Bloom",
  "category": "Fitness",
  "free": true,
  "tagline": "Strength training for women — powerful, floral, unapologetic.",
  "palette": {
   "bg": "#171016",
   "accent": "#FF5C8A",
   "accent2": "#FFC24B",
   "ink": "#FFF0F3"
  },
  "style": "bold strength studio",
  "layout": "split",
  "motion": [
   "Barbell load counter",
   "Class timetable filter",
   "Before/after strength stats"
  ],
  "prompt": "Build a premium animated website for “Iron Bloom” (fitness) for women starting or returning to strength training. Feel: bold strength studio. Tagline: “Strength training for women — powerful, floral, unapologetic.” Bespoke, not template-like.\n\nMotion: barbell load counter on load (700ms ease-out); class timetable filter on scroll/hover; before/after strength stats as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nLayout: split hero — split hero: lifter photo right, huge stacked headline left ('Strong is the new soft') with trial CTA. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nType and colour: Archivo Black-style display with Inter body. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #171016, accent #FF5C8A (CTAs/highlights only), accent2 #FFC24B (badges/charts/underlines, sparingly), ink #FFF0F3. Check WCAG AA.\n\nSignature component: a plate-loading widget: add plates, see total kilos animate. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: high-contrast gym photography with floral graphic overlays; alt text + lazy-loading.\n\nSections in order: (1) Programs — strength, conditioning, mobility cards. (2) Coaches — profiles with certifications. (3) Timetable — filterable weekly classes. (4) Results — member strength milestones, not weight loss. (5) Pricing — membership tiers with pause policy. Footer with contact, socials, copyright.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: React + Tailwind, components for Nav/Hero/sections/Footer, useInView hook for reveals. Do not: no weight-loss shame copy, no pink glitter, no before/after body photos. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "pulse-yoga-loft",
  "name": "Pulse Yoga Loft",
  "category": "Fitness",
  "free": false,
  "tagline": "A breath-paced yoga studio site that slows you down on purpose.",
  "palette": {
   "bg": "#F3EFE7",
   "accent": "#7A8B6F",
   "accent2": "#D9A679",
   "ink": "#2E332A"
  },
  "style": "calm wellness",
  "layout": "center",
  "motion": [
   "Breathing circle animation",
   "Slow fade transitions",
   "Sunrise gradient shift"
  ]
 },
 {
  "id": "velocity-club",
  "name": "Velocity Club",
  "category": "Fitness",
  "free": false,
  "tagline": "A sprint-and-HIIT club with race-day energy and neon timing boards.",
  "palette": {
   "bg": "#05070A",
   "accent": "#C6FF00",
   "accent2": "#00C2FF",
   "ink": "#F2F7FA"
  },
  "style": "neon athletic club",
  "layout": "stacked",
  "motion": [
   "Split-time ticker",
   "Sprint streak lines",
   "Leaderboard row shuffle"
  ]
 },
 {
  "id": "atelier-noir-bags",
  "name": "Atelier Noir Bags",
  "category": "E-commerce",
  "free": true,
  "tagline": "Luxury leather goods with gallery-grade product storytelling.",
  "palette": {
   "bg": "#0E0D0C",
   "accent": "#C8A97E",
   "accent2": "#6E5540",
   "ink": "#F3EDE4"
  },
  "style": "luxury editorial commerce",
  "layout": "editorial",
  "motion": [
   "Product rotate on drag",
   "Stitch line draw animation",
   "Cart drawer slide-in"
  ],
  "prompt": "Build a premium animated website for “Atelier Noir Bags” (e-commerce) for buyers of considered, long-life luxury goods. Feel: luxury editorial commerce. Tagline: “Luxury leather goods with gallery-grade product storytelling.” Bespoke, not template-like.\n\nLayout: editorial hero — editorial hero: one bag on a plinth, huge serif name, 'shop the collection' text link with arrow. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nMotion: product rotate on drag on load (700ms ease-out); stitch line draw animation on scroll/hover; cart drawer slide-in as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSections in order: (1) Collection — grid with hover second-image swap. (2) Craft — workshop story with stitching close-ups. (3) Materials — leather origins and care guide. (4) Reviews — short quotes with star rows. (5) Newsletter — quiet footer signup. Footer with contact, socials, copyright.\n\nType and colour: Cormorant Garamond with Archivo for prices and labels. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #0E0D0C, accent #C8A97E (CTAs/highlights only), accent2 #6E5540 (badges/charts/underlines, sparingly), ink #F3EDE4. Check WCAG AA.\n\nSignature component: drag-to-rotate product viewer with stitch-detail zoom points. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: studio product shots on stone and shadow, macro leather texture; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: one self-contained HTML file, embedded CSS + vanilla JS, CSS/SVG visuals only. Do not: no sale banners, no countdowns, no cluttered mega-menu. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "sneaker-orbit",
  "name": "Sneaker Orbit",
  "category": "E-commerce",
  "free": false,
  "tagline": "Limited sneakers dropping like satellites — loud, fast, collectible.",
  "palette": {
   "bg": "#101014",
   "accent": "#FF3D00",
   "accent2": "#00E5FF",
   "ink": "#FFFFFF"
  },
  "style": "bold drop commerce",
  "layout": "center",
  "motion": [
   "Orbit ring rotation",
   "Drop countdown flip",
   "Size selector shake on sold out"
  ]
 },
 {
  "id": "botanica-skin",
  "name": "Botanica Skin",
  "category": "E-commerce",
  "free": false,
  "tagline": "Botanical skincare with ingredient transparency front and centre.",
  "palette": {
   "bg": "#F7F3EC",
   "accent": "#4A7C59",
   "accent2": "#E0B084",
   "ink": "#243528"
  },
  "style": "soft botanical commerce",
  "layout": "split",
  "motion": [
   "Leaf shadow sway",
   "Ingredient % bars",
   "Routine builder steps"
  ]
 },
 {
  "id": "skyline-keys",
  "name": "Skyline Keys",
  "category": "Real Estate",
  "free": false,
  "tagline": "Penthouse listings presented like a private viewing invitation.",
  "palette": {
   "bg": "#0B1220",
   "accent": "#D4AF6A",
   "accent2": "#5B7C99",
   "ink": "#EEF2F6"
  },
  "style": "luxury property",
  "layout": "split",
  "motion": [
   "Floor-plan line draw",
   "View panorama pan",
   "Price counter reveal"
  ]
 },
 {
  "id": "courtyard-homes",
  "name": "Courtyard Homes",
  "category": "Real Estate",
  "free": false,
  "tagline": "Warm family homes around green courtyards, sold with honesty.",
  "palette": {
   "bg": "#FAF6EF",
   "accent": "#C96F4A",
   "accent2": "#7A9B76",
   "ink": "#2F2A24"
  },
  "style": "warm residential",
  "layout": "editorial",
  "motion": [
   "Map pin pulse",
   "Mortgage slider update",
   "Photo strip auto-scroll"
  ]
 },
 {
  "id": "calm-clinic",
  "name": "Calm Clinic",
  "category": "Health",
  "free": false,
  "tagline": "A dental clinic site designed to lower heart rates, not raise them.",
  "palette": {
   "bg": "#EFF6F6",
   "accent": "#2A9D8F",
   "accent2": "#F4A261",
   "ink": "#173F3A"
  },
  "style": "calm healthcare",
  "layout": "center",
  "motion": [
   "Soft blob morph",
   "Appointment step progress",
   "Gentle icon draw-in"
  ]
 },
 {
  "id": "vitalis-care",
  "name": "Vitalis Care",
  "category": "Health",
  "free": false,
  "tagline": "Remote health monitoring with a clinician-grade dashboard feel.",
  "palette": {
   "bg": "#0C1F2E",
   "accent": "#35C4B5",
   "accent2": "#FFB84D",
   "ink": "#E8F4F2"
  },
  "style": "clinical dashboard health",
  "layout": "dashboard",
  "motion": [
   "Vitals sparkline draw",
   "Alert threshold markers",
   "Device pairing steps"
  ]
 },
 {
  "id": "bright-path-academy",
  "name": "Bright Path Academy",
  "category": "Education",
  "free": false,
  "tagline": "A joyful school site parents trust and kids actually like.",
  "palette": {
   "bg": "#FFF8EC",
   "accent": "#FF8A3D",
   "accent2": "#2E9CCA",
   "ink": "#263238"
  },
  "style": "joyful education",
  "layout": "stacked",
  "motion": [
   "Path dotted-line draw",
   "Badge pop-ins",
   "Classroom photo collage"
  ]
 },
 {
  "id": "code-orchard",
  "name": "Code Orchard",
  "category": "Education",
  "free": false,
  "tagline": "Learn to code by growing projects, not watching lectures.",
  "palette": {
   "bg": "#0F1A12",
   "accent": "#8FE388",
   "accent2": "#FFC24B",
   "ink": "#EAF5EA"
  },
  "style": "dark playful coding school",
  "layout": "split",
  "motion": [
   "Code typing effect",
   "Tree growth progress",
   "Project card sprout-in"
  ]
 },
 {
  "id": "atlas-drift",
  "name": "Atlas Drift",
  "category": "Travel",
  "free": false,
  "tagline": "Slow travel journals and small-group trips, atlas-paper aesthetic.",
  "palette": {
   "bg": "#F4EFE3",
   "accent": "#1F5F6E",
   "accent2": "#C96F4A",
   "ink": "#22303A"
  },
  "style": "vintage atlas editorial",
  "layout": "editorial",
  "motion": [
   "Route line draw on map",
   "Compass rose slow spin",
   "Postcard flip cards"
  ]
 },
 {
  "id": "island-hopper",
  "name": "Island Hopper",
  "category": "Travel",
  "free": false,
  "tagline": "Ferry-and-beach island trips with sunshine in every pixel.",
  "palette": {
   "bg": "#FFF7E6",
   "accent": "#00A8B5",
   "accent2": "#FF6B4A",
   "ink": "#123B40"
  },
  "style": "tropical bright travel",
  "layout": "center",
  "motion": [
   "Wave divider animation",
   "Ferry route dash flow",
   "Price card bounce-in"
  ]
 },
 {
  "id": "echomind",
  "name": "EchoMind",
  "category": "AI Product",
  "free": true,
  "tagline": "An AI meeting assistant that remembers what your team forgets.",
  "palette": {
   "bg": "#0A0A14",
   "accent": "#8B7CFF",
   "accent2": "#38E1C6",
   "ink": "#F0EFFF"
  },
  "style": "dark AI product",
  "layout": "center",
  "motion": [
   "Waveform to text morph",
   "Memory graph node pulse",
   "Summary card type-in"
  ],
  "prompt": "Build a premium animated website for “EchoMind” (ai product) for teams drowning in meeting notes. Feel: dark AI product. Tagline: “An AI meeting assistant that remembers what your team forgets.” Bespoke, not template-like.\n\nType and colour: Sora headings with Inter body and mono timestamps. Display clamp(40px,6vw,76px), body 17px/1.6, labels 12px uppercase, 0.12em tracking. Palette: background #0A0A14, accent #8B7CFF (CTAs/highlights only), accent2 #38E1C6 (badges/charts/underlines, sparingly), ink #F0EFFF. Check WCAG AA.\n\nLayout: center hero — centered headline above a waveform that morphs into transcript lines, then a summary card types itself. Sticky nav (logo, four links, one primary CTA), 1200px max width, 24px gutters, 96px section padding (64px mobile).\n\nMotion: waveform to text morph on load (700ms ease-out); memory graph node pulse on scroll/hover; summary card type-in as signature micro-interaction. Scroll-reveal fade-and-rise everywhere (24px, 80ms stagger); seamless marquee where it fits (pause on hover), 4px hover lifts on cards, and counters that animate once at 40% visibility. Honour prefers-reduced-motion: kill parallax/marquee/particles, keep content visible.\n\nSections in order: (1) How It Works — record, transcribe, recall in three panels. (2) Memory Graph — decisions linked across meetings. (3) Integrations — calendar and chat logos. (4) Privacy — retention controls and SOC 2 note. (5) Pricing — per-seat with free trial terms. Footer with contact, socials, copyright.\n\nSignature component: clicking a transcript line highlights the decision it produced in the summary. Components: pill buttons, 16–24px cards, chips, accordions, labelled inputs with inline errors. Imagery: dark glass panels, violet-cyan waveform graphics, clean UI; alt text + lazy-loading.\n\nResponsive/a11y: single column under 768px, focus-trapped hamburger (Escape closes), 44px targets, no overflow at 360px, landmarks, skip link, visible focus.\n\nTech: React + Tailwind, components for Nav/Hero/sections/Footer, useInView hook for reveals. Do not: no robot mascots, no 'revolutionary' hype, no fake accuracy percentages. No lorem ipsum, broken images, autoplaying audio, or animation that blocks reading. Use CSS variables for the palette; comment the code lightly."
 },
 {
  "id": "prompt-atelier",
  "name": "Prompt Atelier",
  "category": "AI Product",
  "free": false,
  "tagline": "A prompt library for designers, curated like a gallery.",
  "palette": {
   "bg": "#141210",
   "accent": "#FFD166",
   "accent2": "#EF476F",
   "ink": "#F7F2E9"
  },
  "style": "gallery AI tool",
  "layout": "split",
  "motion": [
   "Prompt card shuffle",
   "Copy-button success tick",
   "Tag filter morph"
  ]
 },
 {
  "id": "lumen-agent",
  "name": "Lumen Agent",
  "category": "AI Product",
  "free": false,
  "tagline": "An autonomous support agent with a human handover you can trust.",
  "palette": {
   "bg": "#F5F7FF",
   "accent": "#4F46E5",
   "accent2": "#06B6D4",
   "ink": "#141B34"
  },
  "style": "bright AI SaaS",
  "layout": "dashboard",
  "motion": [
   "Chat resolution flow",
   "Confidence meter fill",
   "Handover switch animation"
  ]
 }
];
