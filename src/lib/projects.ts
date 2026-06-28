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

export const PROJECTS: Project[] = [
  {
    id: "ai-robotics",
    name: "AI & Robotics Workshop",
    codename: "ARW-01",
    category: "AI/Robotics",
    description:
      "Premium full-stack landing for the AI & Robotics Summer Workshop — curriculum, registration funnel, and cohort telemetry.",
    live: "https://ai-robotics-workshop-lyart.vercel.app",
    repo: `${GH}/ai-robotics-workshop`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "wingman-ai",
    name: "Wingman AI",
    codename: "WMA-02",
    category: "AI/Robotics",
    description:
      "Conversational AI co-pilot interface — assistant-style chat with adaptive prompt routing and a futuristic operator UI.",
    live: "https://wingman-ai.vercel.app",
    repo: `${GH}/wingman-ai`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "nayepankh",
    name: "Nayepankh AI",
    codename: "NPK-03",
    category: "AI/Robotics",
    description:
      "Talent Discovery & Internship Screening System — AI-driven candidate evaluation pipeline with structured intake.",
    live: "https://nayepankh-ai.vercel.app",
    repo: `${GH}/nayepankh-ai`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "summer-hub",
    name: "Summer Workshop Hub",
    codename: "SWH-04",
    category: "Web App",
    description:
      "Cohort-aware workshop portal — schedules, registrations, and live module tracking for technical bootcamps.",
    live: "https://summer-workshop-hub.vercel.app",
    repo: `${GH}/summer-workshop-hub`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "workshop-fe",
    name: "Workshop Frontend Console",
    codename: "WFC-05",
    category: "Web App",
    description:
      "Operator-grade React console for the workshop platform — module navigation, attendance feed, and admin views.",
    live: "https://workshop-frontend-eta.vercel.app",
    repo: `${GH}/workshop-frontend`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "wedflow",
    name: "WedFlow",
    codename: "WED-06",
    category: "Web App",
    description:
      "Wedding planning workflow — vendor pipeline, RSVP intake, and event-day operational timeline in one console.",
    live: "https://wedflow.vercel.app",
    repo: `${GH}/wedflow`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "resume",
    name: "Ghost Resume Terminal",
    codename: "RES-07",
    category: "Web App",
    description:
      "Recruiter-facing live resume — operational profile, frameworks, and verified experience as an interactive site.",
    live: "https://resume-gold-alpha-89.vercel.app",
    repo: `${GH}/Resume-`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "private-chat",
    name: "Private Chat Companion",
    codename: "PCC-08",
    category: "Cybersecurity",
    description:
      "Lightweight encrypted-feeling private chat companion — ephemeral session UX with no spectator surface.",
    live: "https://private-chat-companion-by-debrajdut.vercel.app",
    repo: `${GH}/private-chat-companion-by-debrajdutta`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "passport-photo",
    name: "Passport Size Photo Studio",
    codename: "PSP-09",
    category: "Creative",
    description:
      "Browser-side passport photo generator — crop, color-correct, and export print-ready sheets without uploads.",
    live: "https://pasport-size-photo-mu.vercel.app",
    repo: `${GH}/pasport-size-photo`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "birthday-1",
    name: "Birthday Liquid Canvas",
    codename: "BDC-10",
    category: "Creative",
    description:
      "Interactive birthday micro-experience with animated canvas, ambient cues, and reactive particle bursts.",
    live: "https://birthday-mu-two-11.vercel.app",
    repo: `${GH}/Birthday-`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "birthday-3",
    name: "Birthday Holo Card",
    codename: "BDC-11",
    category: "Creative",
    description:
      "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals.",
    live: "https://birthday-3-bay.vercel.app",
    repo: `${GH}/Birthday-3`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "love-book",
    name: "My Love Book",
    codename: "MLB-12",
    category: "Creative",
    description:
      "Storybook-style romantic micro-site — animated page turns, soft typography, and intimate motion choreography.",
    live: "https://my-love-book.vercel.app",
    repo: `${GH}/My-love-book`,
    status: "LIVE",
    color: "#e879f9",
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