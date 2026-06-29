export type Project = {
  id: string;
  name: string;
  codename: string;
  category: "Cybersecurity" | "AI/Robotics" | "WebXR" | "Web App" | "Creative" | "Arsenal";
  description: string;
  live?: string;
  repo: string;
  status: "LIVE" | "CLASSIFIED" | "SIMULATED" | "ARSENAL" | "SOURCE";
  cta?: "OPEN_APP" | "OPEN_WEB" | "OPEN_REPO" | "OPEN_LAB";
  color: string;
};

const GH = "https://github.com/Debrajdutta-Developer";

const CY = "#22d3ee";
const GR = "#4ade80";
const MG = "#e879f9";

export const PROJECTS: Project[] = [
  // ── Debraj Dutta — actual deployed apps and real project pages ───────
  {
    id: "ai-robotics", name: "AI & Robotics Workshop", codename: "ARW-01",
    category: "AI/Robotics",
    description: "Premium full-stack landing for the AI & Robotics Summer Workshop — curriculum, registration funnel, and cohort telemetry.",
    live: "https://ai-robotics-workshop-lyart.vercel.app",
    repo: `${GH}/ai-robotics-workshop`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "wingman-ai", name: "Wingman AI", codename: "WMA-02",
    category: "AI/Robotics",
    description: "Conversational AI co-pilot interface — assistant-style chat with adaptive prompt routing and a futuristic operator UI.",
    live: "https://wingman-ai.vercel.app",
    repo: `${GH}/wingman-ai`, status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "nayepankh", name: "Nayepankh AI", codename: "NPK-03",
    category: "AI/Robotics",
    description: "Talent Discovery & Internship Screening System — AI-driven candidate evaluation pipeline with structured intake.",
    live: "https://nayepankh-ai.vercel.app",
    repo: `${GH}/nayepankh-ai`, status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "neurovision", name: "NeuroVision X", codename: "NVX-04",
    category: "AI/Robotics",
    description: "Future Human Interface Simulator — neural HUD prototype exploring next-gen brain-to-screen interaction patterns.",
    live: "https://neurovisionx.vercel.app",
    repo: `${GH}/neurovision-x`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "summer-hub", name: "Summer Workshop Hub", codename: "SWH-05",
    category: "Web App",
    description: "Cohort-aware workshop portal — schedules, registrations, and live module tracking for technical bootcamps.",
    live: "https://summer-workshop-hub.vercel.app",
    repo: `${GH}/summer-workshop-hub`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "workshop-fe", name: "Workshop Frontend Console", codename: "WFC-06",
    category: "Web App",
    description: "Operator-grade React console for the workshop platform — module navigation, attendance feed, and admin views.",
    live: "https://workshop-frontend-eta.vercel.app",
    repo: `${GH}/workshop-frontend`, status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "workshop-api", name: "Workshop Backend API", codename: "WBA-07",
    category: "Web App",
    description: "Backend service repository for the workshop platform — API layer, operational data flow, and server-side project logic.",
    live: `${GH}/workshop-backend`,
    repo: `${GH}/workshop-backend`, status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "wedflow", name: "WedFlow", codename: "WED-08",
    category: "Web App",
    description: "Wedding planning workflow — vendor pipeline, RSVP intake, and event-day operational timeline in one console.",
    live: "https://wedflow.vercel.app",
    repo: `${GH}/wedflow`, status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "wedding", name: "Wedding Invitation Suite", codename: "WED-09",
    category: "Web App",
    description: "Animated wedding invitation site — guest RSVP, schedule, and venue map packaged as a shareable micro-experience.",
    live: "https://wedding.vercel.app",
    repo: `${GH}/wedding-`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "lost-found", name: "Lost & Found Network", codename: "LAF-10",
    category: "Web App",
    description: "Full-stack lost-and-found PWA — auth, item posting, map discovery, real-time chat, claims, and trust scoring.",
    live: "https://lost-and-found-app.vercel.app",
    repo: `${GH}/v0-lost-and-found-app`, status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "resume", name: "Ghost Resume Terminal", codename: "RES-11",
    category: "Web App",
    description: "Recruiter-facing live resume — operational profile, frameworks, and verified experience as an interactive site.",
    live: "https://resume-gold-alpha-89.vercel.app",
    repo: `${GH}/Resume-`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "passport-photo", name: "Passport Size Photo Studio", codename: "PSP-12",
    category: "Creative",
    description: "Browser-side passport photo generator — crop, color-correct, and export print-ready sheets without uploads.",
    live: "https://pasport-size-photo-mu.vercel.app",
    repo: `${GH}/pasport-size-photo`, status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "birthday-1", name: "Birthday Liquid Canvas", codename: "BDC-13",
    category: "Creative",
    description: "Interactive birthday micro-experience with animated canvas, ambient cues, and reactive particle bursts.",
    live: "https://birthday-mu-two-11.vercel.app",
    repo: `${GH}/Birthday-`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "birthday-2", name: "Birthday Mesh Reveal", codename: "BDC-14",
    category: "Creative",
    description: "Second-iteration birthday micro-site — gradient mesh reveal with choreographed motion beats.",
    live: "https://birthday-2.vercel.app",
    repo: `${GH}/Birthday-2`, status: "LIVE", cta: "OPEN_APP", color: GR,
  },
  {
    id: "birthday-3", name: "Birthday Holo Card", codename: "BDC-15",
    category: "Creative",
    description: "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals.",
    live: "https://birthday-3-bay.vercel.app",
    repo: `${GH}/Birthday-3`, status: "LIVE", cta: "OPEN_APP", color: MG,
  },
  {
    id: "love-book", name: "My Love Book", codename: "MLB-16",
    category: "Creative",
    description: "Storybook-style romantic micro-site — animated page turns, soft typography, and intimate motion choreography.",
    live: "https://my-love-book.vercel.app",
    repo: `${GH}/My-love-book`, status: "LIVE", cta: "OPEN_APP", color: CY,
  },
  {
    id: "private-chat", name: "Private Chat AI Companion", codename: "SEC-17",
    category: "Cybersecurity",
    description: "Private chat companion project from AI Studio — mobile-first assistant workflow with a confidentiality-focused UX concept.",
    live: `${GH}/Private-chat-`,
    repo: `${GH}/Private-chat-`, status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "subshield", name: "SubshieldAI", codename: "SEC-18",
    category: "Cybersecurity",
    description: "AI-powered cybersecurity concept project — SubshieldAI threat-protection interface stored in the ChatGPT project repository.",
    live: `${GH}/ChatGPT-`,
    repo: `${GH}/ChatGPT-`, status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "windows12", name: "Windows 12 Simulator", codename: "SIM-19",
    category: "Web App",
    description: "High-fidelity browser OS simulation — draggable windows, start menu, file explorer, notepad, paint, calculator, and app store flows.",
    live: `${GH}/windows12-simulator`,
    repo: `${GH}/windows12-simulator`, status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "khs-study", name: "KHS Study Kit", codename: "EDU-20",
    category: "Web App",
    description: "Student study-kit project — a learning support web concept for organizing school resources and study assistance.",
    live: `${GH}/KHS-study-kit-`,
    repo: `${GH}/KHS-study-kit-`, status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },
  {
    id: "perfect-circle", name: "Perfect Circle Drawing", codename: "GME-21",
    category: "Creative",
    description: "Drawing game project — challenges the player to draw the cleanest possible circle and compare precision.",
    live: `${GH}/Perfect-circle-drawing-`,
    repo: `${GH}/Perfect-circle-drawing-`, status: "SOURCE", cta: "OPEN_REPO", color: CY,
  },
  {
    id: "calculator", name: "Advanced TUI Calculator", codename: "CAL-22",
    category: "Arsenal",
    description: "Python scientific calculator — terminal UI with arithmetic, trig functions, constants, error handling, and unit-tested logic.",
    live: `${GH}/Simple-calculator-for-testing-`,
    repo: `${GH}/Simple-calculator-for-testing-`, status: "SOURCE", cta: "OPEN_REPO", color: MG,
  },
  {
    id: "portfolio-web", name: "Debraj Portfolio Website", codename: "WEB-23",
    category: "Web App",
    description: "Premium portfolio website project — glassmorphism UI, featured projects, hire-me sections, contact flow, and responsive motion.",
    live: "https://medo.dev/projects/app-9rhy51ow5j42",
    repo: `${GH}/My-portfolio-`, status: "LIVE", cta: "OPEN_WEB", color: CY,
  },
  {
    id: "sales-analysis", name: "Sales Performance Analysis", codename: "DAT-24",
    category: "Arsenal",
    description: "Data analysis project — sales cleaning, KPI extraction, charts, insights, and business recommendations.",
    live: `${GH}/2nd-project-`,
    repo: `${GH}/2nd-project-`, status: "SOURCE", cta: "OPEN_REPO", color: GR,
  },

  // ── Working WebXR / AR / Puja references with matching URLs ─────────
  {
    id: "vr-tajmahal", name: "Taj Mahal Street View Trek", codename: "VR-25",
    category: "WebXR",
    description: "Google Street View immersive walk through the Taj Mahal — 360° panoramic VR-grade exploration in-browser.",
    live: "https://www.google.com/maps/about/behind-the-scenes/streetview/treks/taj-mahal/",
    repo: "https://www.google.com/maps/about/behind-the-scenes/streetview/treks/taj-mahal/",
    status: "LIVE", cta: "OPEN_WEB", color: CY,
  },
  {
    id: "vr-immersive", name: "Immersive VR Session", codename: "VR-26",
    category: "WebXR",
    description: "WebXR immersive VR reference scene — headset-ready volumetric room with controller tracking and stereo render.",
    live: "https://immersive-web.github.io/webxr-samples/immersive-vr-session.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", cta: "OPEN_LAB", color: CY,
  },
  {
    id: "vr-teleport", name: "VR Teleportation Lab", codename: "VR-27",
    category: "WebXR",
    description: "Locomotion sandbox — point-and-teleport navigation across a procedurally lit WebXR environment.",
    live: "https://immersive-web.github.io/webxr-samples/teleportation.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", cta: "OPEN_LAB", color: GR,
  },
  {
    id: "vr-hands", name: "VR Hand-Tracking Demo", codename: "VR-28",
    category: "WebXR",
    description: "Three.js WebXR hand-input demo — articulated finger tracking with grab/pinch interactions in stereo VR.",
    live: "https://threejs.org/examples/webxr_vr_handinput.html",
    repo: "https://github.com/mrdoob/three.js",
    status: "LIVE", cta: "OPEN_LAB", color: MG,
  },
  {
    id: "ar-cones", name: "AR Hit-Test Cones", codename: "AR-29",
    category: "WebXR",
    description: "WebXR augmented-reality demo — surface hit-testing places live 3D cones on detected real-world planes.",
    live: "https://threejs.org/examples/webxr_ar_cones.html",
    repo: "https://github.com/mrdoob/three.js",
    status: "LIVE", cta: "OPEN_LAB", color: CY,
  },
  {
    id: "ar-barebones", name: "AR Bare-bones Scene", codename: "AR-30",
    category: "WebXR",
    description: "Minimal WebXR AR reference — camera passthrough overlay with anchored 3D primitives, ideal for AR phones.",
    live: "https://immersive-web.github.io/webxr-samples/ar-barebones.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", cta: "OPEN_LAB", color: GR,
  },
  {
    id: "aframe-anime", name: "A-Frame Anime UI", codename: "AR-31",
    category: "WebXR",
    description: "A-Frame immersive showcase — stylised anime-UI VR scene assembled with declarative HTML primitives.",
    live: "https://aframe.io/examples/showcase/anime-UI/",
    repo: "https://github.com/aframevr/aframe",
    status: "LIVE", cta: "OPEN_LAB", color: MG,
  },
  {
    id: "epuja", name: "ePuja Temple Network", codename: "PUJA-32",
    category: "WebXR",
    description: "Online puja service network for Hindu rituals including Lakshmi, Durga, Saraswati, homam, yagna, and remote temple offerings.",
    live: "https://www.epuja.co.in",
    repo: "https://www.epuja.co.in",
    status: "LIVE", cta: "OPEN_WEB", color: GR,
  },
  {
    id: "pujo-guide", name: "Pujo Guide", codename: "PUJA-33",
    category: "Web App",
    description: "Durga Puja guide web app — GPS-assisted discovery for pandals, itineraries, and route-based pandal hopping.",
    live: "https://pujo-guide.vercel.app",
    repo: "https://pujo-guide.vercel.app",
    status: "LIVE", cta: "OPEN_WEB", color: MG,
  },
  {
    id: "durga-routes", name: "Durga Puja Pandals & Routes", codename: "PUJA-34",
    category: "Web App",
    description: "Durga Puja route planner — curated North and South Kolkata pandal hopping routes with viewable route sections.",
    live: "https://durgapujapandals.vercel.app",
    repo: "https://durgapujapandals.vercel.app",
    status: "LIVE", cta: "OPEN_WEB", color: CY,
  },
  {
    id: "hacker-typer", name: "Hacker Typer Console", codename: "SEC-35",
    category: "Cybersecurity",
    description: "Live hacker-style terminal simulator — green-on-black operator console used for live demos and ops cosplay.",
    live: "https://hacker-typer.com",
    repo: "https://hacker-typer.com",
    status: "LIVE", cta: "OPEN_WEB", color: GR,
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