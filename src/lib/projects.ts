export type Project = {
  id: string;
  name: string;
  codename: string;
  category: "Cybersecurity" | "AI/Robotics" | "WebXR" | "Web App" | "Creative" | "Arsenal";
  description: string;
  details: string;
  contributions: string[];
  stack: string[];
  images: string[]; // absolute URLs (GitHub OG or live-site screenshot)
  live?: string;
  repo: string;
  status: "LIVE" | "CLASSIFIED" | "SIMULATED" | "ARSENAL" | "SOURCE";
  cta?: "OPEN_APP" | "OPEN_WEB" | "OPEN_REPO" | "OPEN_LAB";
  color: string;
};

const GH = "https://github.com/Debrajdutta-Developer";
const OG = (repo: string) => `https://opengraph.githubassets.com/1/Debrajdutta-Developer/${repo}`;
const SHOT = (url: string) => `https://image.thum.io/get/width/1200/${url}`;

const CY = "#22d3ee";
const GR = "#4ade80";
const MG = "#e879f9";

export const PROJECTS: Project[] = [
  {
    id: "ai-robotics", name: "AI & Robotics Workshop", codename: "ARW-01", category: "AI/Robotics",
    description: "Premium full-stack landing for the AI & Robotics Summer Workshop — curriculum, registration funnel, and cohort telemetry.",
    details: "A production landing page for the AI & Robotics Summer Workshop. Handles curriculum browsing, cohort selection, registration intake, and downstream lead capture. Built as an end-to-end front-of-funnel product for a real workshop cohort.",
    contributions: ["Designed the full landing flow & information architecture", "Built the responsive React + Tailwind UI end-to-end", "Wired the registration funnel and cohort telemetry", "Owned deployment and post-launch iterations"],
    stack: ["React", "Tailwind", "Vercel"],
    live: "https://ai-robotics-workshop-lyart.vercel.app",
    repo: `${GH}/ai-robotics-workshop`,
    images: [SHOT("https://ai-robotics-workshop-lyart.vercel.app"), OG("ai-robotics-workshop")],
    status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "wingman-ai", name: "Wingman AI", codename: "WMA-02", category: "AI/Robotics",
    description: "Conversational AI co-pilot interface — assistant-style chat with adaptive prompt routing and a futuristic operator UI.",
    details: "Wingman AI is a conversational co-pilot concept — an operator-grade chat surface with adaptive routing, session memory, and a futuristic HUD aesthetic. Explores how a personal AI agent should feel and respond.",
    contributions: ["Authored the chat UX and operator HUD", "Implemented streaming message rendering", "Designed the prompt-routing layer", "Deployed and iterated on the interaction model"],
    stack: ["React", "TypeScript", "Tailwind"],
    repo: `${GH}/wingman-ai`,
    images: [OG("wingman-ai")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "nayepankh", name: "Nayepankh AI", codename: "NPK-03", category: "AI/Robotics",
    description: "Talent Discovery & Internship Screening System — AI-driven candidate evaluation pipeline with structured intake.",
    details: "Nayepankh AI is a Talent Discovery & Internship Screening System. Structured candidate intake, AI-assisted evaluation, and shortlisting flow — designed to compress hiring cycles for early-career programs.",
    contributions: ["Modelled the candidate schema and screening rubric", "Built the intake forms and applicant dashboard", "Integrated the AI evaluation pipeline", "Shipped the full-stack repo end-to-end"],
    stack: ["Next.js", "AI Gateway", "TypeScript"],
    repo: `${GH}/nayepankh-ai`,
    images: [OG("nayepankh-ai")],
    status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "neurovision", name: "NeuroVision X", codename: "NVX-04", category: "AI/Robotics",
    description: "Future Human Interface Simulator — neural HUD prototype exploring next-gen brain-to-screen interaction patterns.",
    details: "NeuroVision X is a Future Human Interface Simulator — a neural HUD prototype exploring next-generation brain-to-screen interaction, telemetry overlays, and multimodal focus states.",
    contributions: ["Designed the neural HUD visual language", "Built the interaction primitives & overlays", "Prototyped the focus/telemetry states", "Published the concept as an open R&D repo"],
    stack: ["React", "Canvas", "Tailwind"],
    repo: `${GH}/neurovision-x`,
    images: [OG("neurovision-x")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "summer-hub", name: "Summer Workshop Hub", codename: "SWH-05", category: "Web App",
    description: "Cohort-aware workshop portal — schedules, registrations, and live module tracking for technical bootcamps.",
    details: "Operator portal for running technical summer workshops — cohort schedules, registration intake, module progress tracking, and instructor-facing controls in one console.",
    contributions: ["Architected the cohort/module data model", "Built the schedule + registration flows", "Implemented live module tracking UI", "Deployed and maintained the platform"],
    stack: ["React", "TypeScript", "Vercel"],
    live: "https://summer-workshop-hub.vercel.app",
    repo: `${GH}/summer-workshop-hub`,
    images: [SHOT("https://summer-workshop-hub.vercel.app"), OG("summer-workshop-hub")],
    status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "workshop-fe", name: "Workshop Frontend Console", codename: "WFC-06", category: "Web App",
    description: "Operator-grade React console for the workshop platform — module navigation, attendance feed, and admin views.",
    details: "React frontend for the workshop platform — module navigation, attendance feed, admin views, and instructor telemetry. Pairs with workshop-backend for the full stack.",
    contributions: ["Built the operator console UI", "Implemented attendance + admin views", "Integrated with workshop-backend API", "Owned deployment on Vercel"],
    stack: ["React", "TypeScript", "Tailwind"],
    live: "https://workshop-frontend-eta.vercel.app",
    repo: `${GH}/workshop-frontend`,
    images: [SHOT("https://workshop-frontend-eta.vercel.app"), OG("workshop-frontend")],
    status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "workshop-api", name: "Workshop Backend API", codename: "WBA-07", category: "Web App",
    description: "Backend service repository for the workshop platform — API layer, operational data flow, and server-side project logic.",
    details: "Backend service for the workshop platform — REST API layer, data models, and operational logic that powers the Workshop Frontend Console.",
    contributions: ["Designed the API surface and data model", "Implemented core endpoints", "Wired auth + attendance flows", "Maintained the deployment pipeline"],
    stack: ["Node.js", "Express", "REST"],
    repo: `${GH}/workshop-backend`,
    images: [OG("workshop-backend")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "wedflow", name: "WedFlow", codename: "WED-08", category: "Web App",
    description: "Wedding planning workflow — vendor pipeline, RSVP intake, and event-day operational timeline in one console.",
    details: "WedFlow is a wedding planning workflow — vendor pipeline, RSVP intake, budget tracker, and event-day operational timeline unified into a single console for couples and planners.",
    contributions: ["Designed the vendor + RSVP data model", "Built the planner console UI", "Implemented the event-day timeline view", "Shipped end-to-end"],
    stack: ["React", "TypeScript", "Tailwind"],
    repo: `${GH}/wedflow`,
    images: [OG("wedflow")],
    status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "wedding", name: "Wedding Invitation Suite", codename: "WED-09", category: "Web App",
    description: "Animated wedding invitation site — guest RSVP, schedule, and venue map packaged as a shareable micro-experience.",
    details: "Animated shareable wedding invitation — guest RSVP, event schedule, venue map, and story section wrapped in a motion-heavy micro-site.",
    contributions: ["Designed the invitation motion system", "Built the RSVP + schedule modules", "Integrated the venue map", "Deployed as a shareable link"],
    stack: ["React", "Framer Motion"],
    repo: `${GH}/wedding-`,
    images: [OG("wedding-")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "lost-found", name: "Lost & Found Network", codename: "LAF-10", category: "Web App",
    description: "Full-stack lost-and-found PWA — auth, item posting, map discovery, real-time chat, claims, and trust scoring.",
    details: "Full-stack lost-and-found PWA — authenticated item posting, map-based discovery, real-time claim chat, and a trust-scoring layer to reduce fraudulent claims.",
    contributions: ["Modelled items, claims, and trust score", "Built auth + posting + discovery flows", "Implemented real-time claim chat", "Shipped as an installable PWA"],
    stack: ["Next.js", "v0", "TypeScript"],
    repo: `${GH}/v0-lost-and-found-app`,
    images: [OG("v0-lost-and-found-app")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "resume", name: "Ghost Resume Terminal", codename: "RES-11", category: "Web App",
    description: "Recruiter-facing live resume — operational profile, frameworks, and verified experience as an interactive site.",
    details: "Recruiter-facing live resume — operational profile, frameworks, and verified experience rendered as an interactive site with quick-download CV.",
    contributions: ["Authored the operator-style resume format", "Built the interactive resume site", "Wired the downloadable CV", "Deployed on Vercel"],
    stack: ["React", "Tailwind", "Vercel"],
    live: "https://resume-gold-alpha-89.vercel.app",
    repo: `${GH}/Resume-`,
    images: [SHOT("https://resume-gold-alpha-89.vercel.app"), OG("Resume-")],
    status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "passport-photo", name: "Passport Size Photo Studio", codename: "PSP-12", category: "Creative",
    description: "Browser-side passport photo generator — crop, color-correct, and export print-ready sheets without uploads.",
    details: "Fully client-side passport photo generator — crop, color-correct, and export print-ready sheets. Zero uploads: everything happens in-browser for privacy.",
    contributions: ["Built the in-browser crop + color pipeline", "Designed the print-sheet exporter", "Kept the pipeline 100% client-side for privacy", "Deployed as a free public tool"],
    stack: ["React", "Canvas API"],
    live: "https://pasport-size-photo-mu.vercel.app",
    repo: `${GH}/pasport-size-photo`,
    images: [SHOT("https://pasport-size-photo-mu.vercel.app"), OG("pasport-size-photo")],
    status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "birthday-1", name: "Birthday Liquid Canvas", codename: "BDC-13", category: "Creative",
    description: "Interactive birthday micro-experience with animated canvas, ambient cues, and reactive particle bursts.",
    details: "Interactive birthday micro-experience — animated canvas backdrop, ambient audio cues, and reactive particle bursts on interaction.",
    contributions: ["Built the canvas + particle system", "Designed the ambient interaction beats", "Choreographed the reveal sequence", "Deployed as a share-link gift"],
    stack: ["React", "Canvas", "Framer Motion"],
    live: "https://birthday-mu-two-11.vercel.app",
    repo: `${GH}/Birthday-`,
    images: [SHOT("https://birthday-mu-two-11.vercel.app"), OG("Birthday-")],
    status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "birthday-2", name: "Birthday Mesh Reveal", codename: "BDC-14", category: "Creative",
    description: "Second-iteration birthday micro-site — gradient mesh reveal with choreographed motion beats.",
    details: "Second-iteration birthday micro-site — gradient mesh backdrop, choreographed motion beats, and a scripted reveal sequence.",
    contributions: ["Designed the gradient-mesh visual language", "Choreographed the motion beats", "Built the reveal sequence", "Deployed as a personal gift micro-site"],
    stack: ["React", "Framer Motion"],
    repo: `${GH}/Birthday-2`,
    images: [OG("Birthday-2")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "birthday-3", name: "Birthday Holo Card", codename: "BDC-15", category: "Creative",
    description: "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals.",
    details: "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals for a shareable digital card.",
    contributions: ["Designed the holographic card visual", "Built parallax letterform system", "Tuned the reveal motion curves", "Deployed as a live share link"],
    stack: ["React", "Framer Motion"],
    live: "https://birthday-3-bay.vercel.app",
    repo: `${GH}/Birthday-3`,
    images: [SHOT("https://birthday-3-bay.vercel.app"), OG("Birthday-3")],
    status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "love-book", name: "My Love Book", codename: "MLB-16", category: "Creative",
    description: "Storybook-style romantic micro-site — animated page turns, soft typography, and intimate motion choreography.",
    details: "Storybook-style romantic micro-site — animated page turns, soft typography, and intimate motion choreography scripted as a shareable digital love book.",
    contributions: ["Designed the storybook visual system", "Built the page-turn animation engine", "Wrote the choreography for each spread", "Deployed as a personal gift site"],
    stack: ["React", "Framer Motion"],
    repo: `${GH}/My-love-book`,
    images: [OG("My-love-book")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "private-chat-pub", name: "Private Chat Companion", codename: "SEC-17", category: "Cybersecurity",
    description: "Private chat companion — a confidentiality-first assistant workflow with a mobile-first operator UI.",
    details: "Private Chat Companion — an experimental confidentiality-first assistant workflow. Mobile-first operator UI, ephemeral session model, and a design language tuned for privacy-conscious conversations.",
    contributions: ["Designed the confidentiality-first UX", "Built the mobile-first companion UI", "Modelled the ephemeral session flow", "Shipped a public deployment"],
    stack: ["React", "TypeScript"],
    live: "https://private-chat-companion-by-debrajdut.vercel.app",
    repo: `${GH}/private-chat-companion-by-debrajdutta`,
    images: [SHOT("https://private-chat-companion-by-debrajdut.vercel.app"), OG("private-chat-companion-by-debrajdutta")],
    status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "subshield", name: "SubshieldAI", codename: "SEC-18", category: "Cybersecurity",
    description: "AI-powered cybersecurity concept — SubshieldAI threat-protection interface concept in the ChatGPT project repository.",
    details: "SubshieldAI — an AI-powered cybersecurity concept exploring threat-protection UX and telemetry surfacing. Stored inside the ChatGPT concept repo as an experimental interface study.",
    contributions: ["Framed the threat-protection UX concept", "Prototyped the telemetry surface", "Documented the interface study", "Open-sourced the concept repo"],
    stack: ["Concept", "React"],
    repo: `${GH}/ChatGPT-`,
    images: [OG("ChatGPT-")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "windows12", name: "Windows 12 Simulator", codename: "SIM-19", category: "Web App",
    description: "High-fidelity browser OS simulation — draggable windows, start menu, file explorer, notepad, paint, calculator, and app store flows.",
    details: "High-fidelity browser OS simulation — draggable windows, start menu, file explorer, notepad, paint, calculator, and an in-simulator app store. Full desktop metaphor rebuilt in the browser.",
    contributions: ["Built the window manager + z-order engine", "Implemented start menu + file explorer", "Recreated notepad, paint, and calculator apps", "Designed the in-sim app store flow"],
    stack: ["JavaScript", "HTML", "CSS"],
    repo: `${GH}/windows12-simulator`,
    images: [OG("windows12-simulator")],
    status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "khs-study", name: "KHS Study Kit", codename: "EDU-20", category: "Web App",
    description: "Student study-kit — a learning support web app that helps school students organize resources and get study assistance.",
    details: "KHS Study Kit — a learning support web app that helps school students organize resources, schedule study sessions, and access subject-wise study assistance.",
    contributions: ["Designed the student-facing information architecture", "Built the resource organization module", "Implemented the study-assistance flow", "Open-sourced the toolkit"],
    stack: ["HTML", "CSS", "JavaScript"],
    repo: `${GH}/KHS-study-kit-`,
    images: [OG("KHS-study-kit-")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "perfect-circle", name: "Perfect Circle Drawing", codename: "GME-21", category: "Creative",
    description: "Drawing game — challenges the player to draw the cleanest possible circle and scores geometric precision.",
    details: "Drawing game that challenges the player to draw the cleanest possible circle by hand and scores it against ideal-circle geometry — precision, roundness, and closure.",
    contributions: ["Designed the scoring algorithm", "Built the drawing capture pipeline", "Implemented the geometric precision engine", "Shipped as an open source game"],
    stack: ["JavaScript", "Canvas"],
    repo: `${GH}/Perfect-circle-drawing-`,
    images: [OG("Perfect-circle-drawing-")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "calculator", name: "Scientific TUI Calculator", codename: "CAL-22", category: "Arsenal",
    description: "Python scientific calculator — terminal UI with arithmetic, trig functions, constants, error handling, and unit-tested logic.",
    details: "Python scientific calculator with a terminal UI — arithmetic, trig, constants, robust error handling, and a unit-tested core. Used as a testing sandbox for CI patterns.",
    contributions: ["Implemented the calculator core", "Added trig + constants + error handling", "Wrote the unit test suite", "Used as a CI testing sandbox"],
    stack: ["Python"],
    repo: `${GH}/Simple-calculator-for-testing-`,
    images: [OG("Simple-calculator-for-testing-")],
    status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "portfolio-web", name: "Debraj Portfolio (Legacy)", codename: "WEB-23", category: "Web App",
    description: "Earlier portfolio website — glassmorphism UI, featured projects, hire-me section, contact flow, and responsive motion.",
    details: "Earlier iteration of the portfolio — glassmorphism UI, featured projects, hire-me section, contact flow, and responsive motion. Predecessor to this current cyber-portfolio.",
    contributions: ["Designed the glassmorphism system", "Built featured project cards", "Implemented the contact flow", "Iterated toward this current portfolio"],
    stack: ["React", "Tailwind"],
    repo: `${GH}/My-portfolio-`,
    images: [OG("My-portfolio-")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "sales-analysis", name: "Sales Performance Analysis", codename: "DAT-24", category: "Arsenal",
    description: "Data analysis project — sales cleaning, KPI extraction, charts, insights, and business recommendations.",
    details: "Data analysis project — sales cleaning, KPI extraction, chart generation, insight write-up, and actionable business recommendations delivered as a repo-based report.",
    contributions: ["Cleaned and normalized the sales dataset", "Extracted KPIs and cohort views", "Produced charts + insight narrative", "Delivered business recommendations"],
    stack: ["Python", "pandas"],
    repo: `${GH}/2nd-project-`,
    images: [OG("2nd-project-")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "shadowbound", name: "Shadowbound Backend", codename: "SEC-25", category: "Cybersecurity",
    description: "Backend service repo for the Shadowbound project — server-side scaffolding and API layer.",
    details: "Backend service repository for the Shadowbound project — API scaffolding, server-side logic, and operational data flow for a stealth-oriented app concept.",
    contributions: ["Designed the API surface", "Built server-side scaffolding", "Modelled the operational data flow", "Maintained the deployment"],
    stack: ["Node.js", "Express"],
    repo: `${GH}/shadowbound-backend`,
    images: [OG("shadowbound-backend")],
    status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "binance-bot", name: "Binance Futures Trading Bot", codename: "BOT-26", category: "Arsenal",
    description: "Binance futures trading bot — signal-driven order execution, risk controls, and configurable strategy hooks.",
    details: "Binance futures trading bot — signal ingestion, order execution against the Binance API, risk controls (stop-loss, position sizing), and pluggable strategy hooks.",
    contributions: ["Wrote the Binance API integration", "Built signal ingestion + execution loop", "Added stop-loss + position sizing controls", "Exposed strategy hooks for iteration"],
    stack: ["Python", "Binance API"],
    repo: `${GH}/binance-futures-trading-bot`,
    images: [OG("binance-futures-trading-bot")],
    status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
];

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
};
