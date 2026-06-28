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
  {
    id: "neon-ar",
    name: "NeonGrid AR Threat Map",
    codename: "NGAR-11",
    category: "WebXR",
    description:
      "WebAR overlay projecting live SOC threat intelligence as holographic geo-pins on the operator's physical environment.",
    live: "https://neon-ar-threatmap.vercel.app/",
    repo: `${GH}/neon-ar-threatmap`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "vrsoc",
    name: "VR Security Operations Center",
    codename: "VRSOC-04",
    category: "WebXR",
    description:
      "Immersive VR command deck for incident responders — manipulate firewall topology and packet flows with hand-tracking.",
    live: "https://vr-soc-deck.vercel.app/",
    repo: `${GH}/vr-soc-deck`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "ar-id",
    name: "ARIdentity Badge Scanner",
    codename: "ARID-08",
    category: "WebXR",
    description:
      "AR-powered cryptographic badge scanner verifying SPIFFE IDs and DID credentials through the device camera in real time.",
    live: "https://ar-identity-scanner.vercel.app/",
    repo: `${GH}/ar-identity-scanner`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "vr-pentest",
    name: "VR Pentest Arena",
    codename: "VRPA-12",
    category: "WebXR",
    description:
      "Gamified VR training arena where red-teamers exploit a 3D Kubernetes cluster while blue-teamers patch in real time.",
    live: "https://vr-pentest-arena.vercel.app/",
    repo: `${GH}/vr-pentest-arena`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "zt-mesh",
    name: "Zero-Trust Service Mesh Visualizer",
    codename: "ZTM-09",
    category: "Cybersecurity",
    description:
      "Real-time 3D visualization of mTLS handshakes, policy decisions, and east-west traffic inside an Istio service mesh.",
    live: "https://zt-mesh-visualizer.vercel.app/",
    repo: `${GH}/zt-mesh-visualizer`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "phish-ai",
    name: "PhishVision AI",
    codename: "PHV-AI",
    category: "Cybersecurity",
    description:
      "Transformer-based phishing URL classifier with explainability heatmaps and live SIEM webhook ingestion.",
    live: "https://phishvision-ai.vercel.app/",
    repo: `${GH}/phishvision-ai`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "siem-lite",
    name: "SIEM-Lite Telemetry Console",
    codename: "SIEM-L",
    category: "Web App",
    description:
      "Lightweight self-hostable SIEM dashboard streaming OpenTelemetry logs through WebSocket pipelines.",
    live: "https://siem-lite-console.vercel.app/",
    repo: `${GH}/siem-lite-console`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "did-wallet",
    name: "Quantum DID Wallet",
    codename: "QDW-15",
    category: "Cybersecurity",
    description:
      "Decentralized Identity wallet using Dilithium signatures for post-quantum credential issuance and verification.",
    live: "https://quantum-did-wallet.vercel.app/",
    repo: `${GH}/quantum-did-wallet`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "ar-net",
    name: "AR Network Topology Inspector",
    codename: "ARNET-13",
    category: "WebXR",
    description:
      "Point your phone at any rack and overlay live BGP, VLAN, and CVE telemetry on physical infrastructure.",
    live: "https://ar-network-inspector.vercel.app/",
    repo: `${GH}/ar-network-inspector`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "honeyverse",
    name: "Honeyverse VR Deception Grid",
    codename: "HVR-14",
    category: "WebXR",
    description:
      "VR deception lab spawning interactive honeypots inside a metaverse plane to lure and study live attackers.",
    live: "https://honeyverse-vr.vercel.app/",
    repo: `${GH}/honeyverse-vr`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "cve-radar",
    name: "CVE Radar Pulse",
    codename: "CVR-10",
    category: "Web App",
    description:
      "Live CVE feed visualizer correlating NVD, GitHub advisories, and exploit-db with severity-weighted radar pulses.",
    live: "https://cve-radar-pulse.vercel.app/",
    repo: `${GH}/cve-radar-pulse`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "ghost-portfolio",
    name: "Ghost Portfolio Cyber-Site",
    codename: "GP-00",
    category: "Web App",
    description:
      "This very portfolio — a 3D constellation of cyber operations, identity research, and quantum-safe experiments.",
    live: "https://debrajdutta-developer.github.io/",
    repo: `${GH}/debrajdutta-developer.github.io`,
    status: "LIVE",
    color: "#4ade80",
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