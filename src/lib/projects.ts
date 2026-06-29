export type Project = {
  id: string;
  name: string;
  codename: string;
  category: "Cybersecurity" | "AI/Robotics" | "WebXR" | "Web App" | "Creative" | "Arsenal";
  description: string;
  live?: string;
  repo: string;
  status: "LIVE" | "CLASSIFIED" | "SIMULATED" | "ARSENAL";
  color: string;
};

const GH = "https://github.com/Debrajdutta-Developer";

const CY = "#22d3ee";
const GR = "#4ade80";
const MG = "#e879f9";

export const PROJECTS: Project[] = [
  // ── Personal builds (verified live) ──────────────────────────────────
  {
    id: "ai-robotics", name: "AI & Robotics Workshop", codename: "ARW-01",
    category: "AI/Robotics",
    description: "Premium full-stack landing for the AI & Robotics Summer Workshop — curriculum, registration funnel, and cohort telemetry.",
    live: "https://ai-robotics-workshop-lyart.vercel.app",
    repo: `${GH}/ai-robotics-workshop`, status: "LIVE", color: CY,
  },
  {
    id: "wingman-ai", name: "Wingman AI", codename: "WMA-02",
    category: "AI/Robotics",
    description: "Conversational AI co-pilot interface — assistant-style chat with adaptive prompt routing and a futuristic operator UI.",
    live: "https://wingman-ai.vercel.app",
    repo: `${GH}/wingman-ai`, status: "LIVE", color: GR,
  },
  {
    id: "nayepankh", name: "Nayepankh AI", codename: "NPK-03",
    category: "AI/Robotics",
    description: "Talent Discovery & Internship Screening System — AI-driven candidate evaluation pipeline with structured intake.",
    live: "https://nayepankh-ai.vercel.app",
    repo: `${GH}/nayepankh-ai`, status: "LIVE", color: MG,
  },
  {
    id: "neurovision", name: "NeuroVision X", codename: "NVX-04",
    category: "AI/Robotics",
    description: "Future Human Interface Simulator — neural HUD prototype exploring next-gen brain-to-screen interaction patterns.",
    live: "https://neurovision.vercel.app",
    repo: `${GH}/neurovision-x`, status: "LIVE", color: CY,
  },
  {
    id: "summer-hub", name: "Summer Workshop Hub", codename: "SWH-05",
    category: "Web App",
    description: "Cohort-aware workshop portal — schedules, registrations, and live module tracking for technical bootcamps.",
    live: "https://summer-workshop-hub.vercel.app",
    repo: `${GH}/summer-workshop-hub`, status: "LIVE", color: CY,
  },
  {
    id: "workshop-fe", name: "Workshop Frontend Console", codename: "WFC-06",
    category: "Web App",
    description: "Operator-grade React console for the workshop platform — module navigation, attendance feed, and admin views.",
    live: "https://workshop-frontend-eta.vercel.app",
    repo: `${GH}/workshop-frontend`, status: "LIVE", color: GR,
  },
  {
    id: "wedflow", name: "WedFlow", codename: "WED-07",
    category: "Web App",
    description: "Wedding planning workflow — vendor pipeline, RSVP intake, and event-day operational timeline in one console.",
    live: "https://wedflow.vercel.app",
    repo: `${GH}/wedflow`, status: "LIVE", color: MG,
  },
  {
    id: "wedding", name: "Wedding Invitation Suite", codename: "WED-08",
    category: "Web App",
    description: "Animated wedding invitation site — guest RSVP, schedule, and venue map packaged as a shareable micro-experience.",
    live: "https://wedding.vercel.app",
    repo: `${GH}/wedding-`, status: "LIVE", color: CY,
  },
  {
    id: "lost-found", name: "Lost & Found Console", codename: "LAF-09",
    category: "Web App",
    description: "Community lost & found reporting tool — structured item intake, search, and claim-routing workflow.",
    live: "https://lost-and-found-app.vercel.app",
    repo: `${GH}/v0-lost-and-found-app`, status: "LIVE", color: GR,
  },
  {
    id: "resume", name: "Ghost Resume Terminal", codename: "RES-10",
    category: "Web App",
    description: "Recruiter-facing live resume — operational profile, frameworks, and verified experience as an interactive site.",
    live: "https://resume-gold-alpha-89.vercel.app",
    repo: `${GH}/Resume-`, status: "LIVE", color: CY,
  },
  {
    id: "passport-photo", name: "Passport Size Photo Studio", codename: "PSP-11",
    category: "Creative",
    description: "Browser-side passport photo generator — crop, color-correct, and export print-ready sheets without uploads.",
    live: "https://pasport-size-photo.vercel.app",
    repo: `${GH}/pasport-size-photo`, status: "LIVE", color: MG,
  },
  {
    id: "birthday-1", name: "Birthday Liquid Canvas", codename: "BDC-12",
    category: "Creative",
    description: "Interactive birthday micro-experience with animated canvas, ambient cues, and reactive particle bursts.",
    live: "https://birthday-mu-two-11.vercel.app",
    repo: `${GH}/Birthday-`, status: "LIVE", color: CY,
  },
  {
    id: "birthday-2", name: "Birthday Mesh Reveal", codename: "BDC-13",
    category: "Creative",
    description: "Second-iteration birthday micro-site — gradient mesh reveal with choreographed motion beats.",
    live: "https://birthday-2.vercel.app",
    repo: `${GH}/Birthday-2`, status: "LIVE", color: GR,
  },
  {
    id: "birthday-3", name: "Birthday Holo Card", codename: "BDC-14",
    category: "Creative",
    description: "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals.",
    live: "https://birthday-3-bay.vercel.app",
    repo: `${GH}/Birthday-3`, status: "LIVE", color: MG,
  },
  {
    id: "love-book", name: "My Love Book", codename: "MLB-15",
    category: "Creative",
    description: "Storybook-style romantic micro-site — animated page turns, soft typography, and intimate motion choreography.",
    live: "https://my-love-book.vercel.app",
    repo: `${GH}/My-love-book`, status: "LIVE", color: CY,
  },

  // ── VR / AR immersive experiences (curated public WebXR) ─────────────
  {
    id: "vr-puja", name: "Virtual Puja Darshan", codename: "VR-16",
    category: "WebXR",
    description: "Online puja & darshan portal — live virtual Durga, Lakshmi & Kali puja booking with streamed temple rituals.",
    live: "https://www.virtualpuja.com",
    repo: "https://www.virtualpuja.com",
    status: "LIVE", color: MG,
  },
  {
    id: "epuja", name: "ePuja Temple Network", codename: "VR-17",
    category: "WebXR",
    description: "Pan-India temple network for remote Lakshmi, Durga, and Saraswati puja with virtual sankalp and live prasad dispatch.",
    live: "https://www.epuja.co.in",
    repo: "https://www.epuja.co.in",
    status: "LIVE", color: GR,
  },
  {
    id: "vr-tajmahal", name: "Taj Mahal VR Trek", codename: "VR-18",
    category: "WebXR",
    description: "Google Street View immersive walk through the Taj Mahal — 360° panoramic VR-grade exploration in-browser.",
    live: "https://www.google.com/maps/about/behind-the-scenes/streetview/treks/taj-mahal/",
    repo: "https://www.google.com/maps/about/behind-the-scenes/streetview/treks/taj-mahal/",
    status: "LIVE", color: CY,
  },
  {
    id: "vr-immersive", name: "Immersive VR Session", codename: "VR-19",
    category: "WebXR",
    description: "WebXR immersive VR reference scene — headset-ready volumetric room with controller tracking and stereo render.",
    live: "https://immersive-web.github.io/webxr-samples/immersive-vr-session.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", color: CY,
  },
  {
    id: "vr-teleport", name: "VR Teleportation Lab", codename: "VR-20",
    category: "WebXR",
    description: "Locomotion sandbox — point-and-teleport navigation across a procedurally lit WebXR environment.",
    live: "https://immersive-web.github.io/webxr-samples/teleportation.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", color: GR,
  },
  {
    id: "vr-hands", name: "VR Hand-Tracking Demo", codename: "VR-21",
    category: "WebXR",
    description: "Three.js WebXR hand-input demo — articulated finger tracking with grab/pinch interactions in stereo VR.",
    live: "https://threejs.org/examples/webxr_vr_handinput.html",
    repo: "https://github.com/mrdoob/three.js",
    status: "LIVE", color: MG,
  },
  {
    id: "ar-cones", name: "AR Hit-Test Cones", codename: "AR-22",
    category: "WebXR",
    description: "WebXR augmented-reality demo — surface hit-testing places live 3D cones on detected real-world planes.",
    live: "https://threejs.org/examples/webxr_ar_cones.html",
    repo: "https://github.com/mrdoob/three.js",
    status: "LIVE", color: CY,
  },
  {
    id: "ar-barebones", name: "AR Bare-bones Scene", codename: "AR-23",
    category: "WebXR",
    description: "Minimal WebXR AR reference — camera passthrough overlay with anchored 3D primitives, ideal for AR phones.",
    live: "https://immersive-web.github.io/webxr-samples/ar-barebones.html",
    repo: "https://github.com/immersive-web/webxr-samples",
    status: "LIVE", color: GR,
  },
  {
    id: "aframe-anime", name: "A-Frame Anime UI", codename: "AR-24",
    category: "WebXR",
    description: "A-Frame immersive showcase — stylised anime-UI VR scene assembled with declarative HTML primitives.",
    live: "https://aframe.io/examples/showcase/anime-UI/",
    repo: "https://github.com/aframevr/aframe",
    status: "LIVE", color: MG,
  },

  // ── Cybersecurity ────────────────────────────────────────────────────
  {
    id: "private-chat", name: "Private Chat Companion", codename: "SEC-25",
    category: "Cybersecurity",
    description: "Lightweight encrypted-feeling private chat companion — ephemeral session UX with no spectator surface.",
    live: "https://private-chat-companion-by-debrajdut.vercel.app",
    repo: `${GH}/private-chat-companion-by-debrajdutta`,
    status: "LIVE", color: GR,
  },
  {
    id: "hacker-typer", name: "Hacker Typer Console", codename: "SEC-26",
    category: "Cybersecurity",
    description: "Live hacker-style terminal simulator — green-on-black operator console used for live demos and ops cosplay.",
    live: "https://hacker-typer.com",
    repo: "https://hacker-typer.com",
    status: "LIVE", color: GR,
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