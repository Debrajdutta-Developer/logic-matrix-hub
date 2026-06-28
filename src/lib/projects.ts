export type Project = {
  id: string;
  name: string;
  codename: string;
  category: "Cybersecurity" | "AI/Robotics" | "WebXR" | "Web App" | "Creative";
  description: string;
  live?: string;
  repo: string;
  status: "LIVE" | "CLASSIFIED" | "SIMULATED";
  color: string;
};

const GH = "https://github.com/Debrajdutta-Developer";

export const PROJECTS: Project[] = [
  {
    id: "qjg",
    name: "Quantum JIT Guardian",
    codename: "QJG-01",
    category: "Cybersecurity",
    description:
      "Just-In-Time provisioning engine for Zero-Trust infrastructure verification. Validates ephemeral identity tokens against quantum-safe attestation chains.",
    live: "https://quantum-jit-guardian.vercel.app/",
    repo: `${GH}/quantum-jit-guardian`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "ghost",
    name: "The Ghost Protocol: Recon",
    codename: "GHOST-Σ",
    category: "Cybersecurity",
    description:
      "AI-driven non-intrusive attack surface mapper across Kubernetes and microservices, analyzing Trust Boundary Drifts in real time.",
    repo: `${GH}/ghost-protocol-recon`,
    status: "CLASSIFIED",
    color: "#4ade80",
  },
  {
    id: "airobo",
    name: "AI Robotics Workshop Hub",
    codename: "ARWH-03",
    category: "AI/Robotics",
    description:
      "Interactive platform showcasing next-gen robotics control structures with telemetry pipelines and autonomous task orchestration.",
    live: "https://ai-robotics-workshop-lyart.vercel.app/",
    repo: `${GH}/ai-robotics-workshop`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "cvm",
    name: "Cyber-Vanguard VR Matrix",
    codename: "CVM-XR",
    category: "WebXR",
    description:
      "WebXR virtual space simulating post-quantum lattice-based encryption key flows inside a secure perimeter mesh.",
    repo: `${GH}/cyber-vanguard-vr`,
    status: "SIMULATED",
    color: "#22d3ee",
  },
  {
    id: "amr",
    name: "AM Remembrance Engine",
    codename: "AMR-07",
    category: "Web App",
    description:
      "Custom state-preservation and memory indexing platform. Persistent context graph for long-running cognitive workflows.",
    live: "https://am-remembrance.onrender.com",
    repo: `${GH}/am-remembrance`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "mist",
    name: "Mist Mukti Interactive Canvas",
    codename: "MIST-MK",
    category: "Creative",
    description:
      "Advanced fluid-dynamics and animation asset deployment. WebGL shaders meet generative composition.",
    live: "https://mist-mukti-birthday-gifr.vercel.app/",
    repo: `${GH}/mist-mukti`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "lattice",
    name: "Lattice Cryptographic Shield",
    codename: "LCS-PQ",
    category: "Cybersecurity",
    description:
      "Post-quantum harvest-now-decrypt-later defense simulator built on lattice-based key encapsulation mechanisms.",
    repo: `${GH}/lattice-shield`,
    status: "SIMULATED",
    color: "#22d3ee",
  },
  {
    id: "bnf",
    name: "Behavioral Normalization Firewall",
    codename: "BNF-AI",
    category: "Cybersecurity",
    description:
      "AI-driven system behavioral profiling. Detects identity supply chain anomalies through continuous baseline drift analysis.",
    repo: `${GH}/behavioral-normalization-firewall`,
    status: "CLASSIFIED",
    color: "#4ade80",
  },
  {
    id: "spire",
    name: "SPIFFE/SPIRE Workload Verifier",
    codename: "SPIRE-Z",
    category: "Cybersecurity",
    description:
      "Zero-Trust microservices identity supply-chain manager issuing cryptographic workload identities at scale.",
    repo: `${GH}/spire-workload-verifier`,
    status: "SIMULATED",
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