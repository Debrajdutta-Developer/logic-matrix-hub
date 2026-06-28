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
    repo: `${GH}/neon-ar-threatmap`,
    status: "SIMULATED",
    color: "#4ade80",
  },
  {
    id: "vrsoc",
    name: "VR Security Operations Center",
    codename: "VRSOC-04",
    category: "WebXR",
    description:
      "Immersive VR command deck for incident responders — manipulate firewall topology and packet flows with hand-tracking.",
    repo: `${GH}/vr-soc-deck`,
    status: "SIMULATED",
    color: "#22d3ee",
  },
  {
    id: "ar-id",
    name: "ARIdentity Badge Scanner",
    codename: "ARID-08",
    category: "WebXR",
    description:
      "AR-powered cryptographic badge scanner verifying SPIFFE IDs and DID credentials through the device camera in real time.",
    repo: `${GH}/ar-identity-scanner`,
    status: "CLASSIFIED",
    color: "#e879f9",
  },
  {
    id: "vr-pentest",
    name: "VR Pentest Arena",
    codename: "VRPA-12",
    category: "WebXR",
    description:
      "Gamified VR training arena where red-teamers exploit a 3D Kubernetes cluster while blue-teamers patch in real time.",
    repo: `${GH}/vr-pentest-arena`,
    status: "SIMULATED",
    color: "#4ade80",
  },
  {
    id: "zt-mesh",
    name: "Zero-Trust Service Mesh Visualizer",
    codename: "ZTM-09",
    category: "Cybersecurity",
    description:
      "Real-time 3D visualization of mTLS handshakes, policy decisions, and east-west traffic inside an Istio service mesh.",
    repo: `${GH}/zt-mesh-visualizer`,
    status: "SIMULATED",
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
    repo: `${GH}/siem-lite-console`,
    status: "CLASSIFIED",
    color: "#e879f9",
  },
  {
    id: "did-wallet",
    name: "Quantum DID Wallet",
    codename: "QDW-15",
    category: "Cybersecurity",
    description:
      "Decentralized Identity wallet using Dilithium signatures for post-quantum credential issuance and verification.",
    repo: `${GH}/quantum-did-wallet`,
    status: "SIMULATED",
    color: "#22d3ee",
  },
  {
    id: "ar-net",
    name: "AR Network Topology Inspector",
    codename: "ARNET-13",
    category: "WebXR",
    description:
      "Point your phone at any rack and overlay live BGP, VLAN, and CVE telemetry on physical infrastructure.",
    repo: `${GH}/ar-network-inspector`,
    status: "SIMULATED",
    color: "#4ade80",
  },
  {
    id: "honeyverse",
    name: "Honeyverse VR Deception Grid",
    codename: "HVR-14",
    category: "WebXR",
    description:
      "VR deception lab spawning interactive honeypots inside a metaverse plane to lure and study live attackers.",
    repo: `${GH}/honeyverse-vr`,
    status: "CLASSIFIED",
    color: "#e879f9",
  },
  {
    id: "cve-radar",
    name: "CVE Radar Pulse",
    codename: "CVR-10",
    category: "Web App",
    description:
      "Live CVE feed visualizer correlating NVD, GitHub advisories, and exploit-db with severity-weighted radar pulses.",
    repo: `${GH}/cve-radar-pulse`,
    status: "SIMULATED",
    color: "#22d3ee",
  },
  {
    id: "ghost-portfolio",
    name: "Ghost Portfolio Cyber-Site",
    codename: "GP-00",
    category: "Web App",
    description:
      "This very portfolio — a 3D constellation of cyber operations, identity research, and quantum-safe experiments.",
    repo: `${GH}/debrajdutta-developer.github.io`,
    status: "SIMULATED",
    color: "#4ade80",
  },
  // === Verified live personal deployments ===
  {
    id: "birthday-1",
    name: "Birthday Liquid Canvas",
    codename: "BDC-16",
    category: "Creative",
    description:
      "Interactive birthday micro-experience with animated canvas, ambient audio cues, and reactive particles.",
    live: "https://birthday-mu-two-11.vercel.app",
    repo: `${GH}/Birthday-`,
    status: "LIVE",
    color: "#e879f9",
  },
  {
    id: "birthday-3",
    name: "Birthday Holo Card",
    codename: "BDC-17",
    category: "Creative",
    description:
      "Holographic greeting micro-app — gradient mesh, parallax letterforms, and motion-tuned reveals.",
    live: "https://birthday-3-bay.vercel.app",
    repo: `${GH}/Birthday-3`,
    status: "LIVE",
    color: "#22d3ee",
  },
  {
    id: "resume",
    name: "Ghost Resume Terminal",
    codename: "RES-18",
    category: "Web App",
    description:
      "Recruiter-facing live resume with embedded telemetry, project links, and CV download endpoint.",
    live: "https://resume-gold-alpha-89.vercel.app",
    repo: `${GH}/Resume-`,
    status: "LIVE",
    color: "#4ade80",
  },
  {
    id: "summer-hub",
    name: "Summer Workshop Hub",
    codename: "SWH-19",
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
    codename: "WFC-20",
    category: "Web App",
    description:
      "Operator-grade React console for the workshop platform — module navigation, attendance feed, and admin views.",
    live: "https://workshop-frontend-eta.vercel.app",
    repo: `${GH}/workshop-frontend`,
    status: "LIVE",
    color: "#e879f9",
  },
  // === Live cybersecurity research arsenal (external industry tools wired into daily ops) ===
  {
    id: "hibp",
    name: "HaveIBeenPwned Recon",
    codename: "HIBP-A1",
    category: "Arsenal",
    description:
      "Breach-exposure lookup integrated into identity-supply-chain audits. Validates whether emails appear in known dumps.",
    live: "https://haveibeenpwned.com",
    repo: `${GH}/identity-recon-notes`,
    status: "ARSENAL",
    color: "#22d3ee",
  },
  {
    id: "vt",
    name: "VirusTotal Pivot",
    codename: "VT-A2",
    category: "Arsenal",
    description:
      "Multi-engine artifact scanner used during incident triage to fingerprint malware, URLs, and IOCs.",
    live: "https://www.virustotal.com",
    repo: `${GH}/ioc-pivot-playbook`,
    status: "ARSENAL",
    color: "#4ade80",
  },
  {
    id: "shodan",
    name: "Shodan Attack-Surface Lens",
    codename: "SHO-A3",
    category: "Arsenal",
    description:
      "Internet-wide scanner used to map external attack surface and exposed services across infrastructure.",
    live: "https://www.shodan.io",
    repo: `${GH}/external-attack-surface`,
    status: "ARSENAL",
    color: "#e879f9",
  },
  {
    id: "ssllabs",
    name: "SSL Labs Cipher Audit",
    codename: "SSL-A4",
    category: "Arsenal",
    description:
      "TLS configuration grader for endpoint hardening reviews — validates cipher suites, HSTS, and cert chains.",
    live: "https://www.ssllabs.com/ssltest/",
    repo: `${GH}/tls-hardening-playbook`,
    status: "ARSENAL",
    color: "#22d3ee",
  },
  {
    id: "secheaders",
    name: "Security Headers Audit",
    codename: "SEC-A5",
    category: "Arsenal",
    description:
      "HTTP response-header grader used in CSP, COOP, and clickjacking hardening reviews across web properties.",
    live: "https://securityheaders.com",
    repo: `${GH}/web-hardening-checklist`,
    status: "ARSENAL",
    color: "#4ade80",
  },
  {
    id: "crtsh",
    name: "crt.sh Certificate Recon",
    codename: "CRT-A6",
    category: "Arsenal",
    description:
      "Certificate transparency search used to enumerate subdomains and discover shadow-IT TLS assets.",
    live: "https://crt.sh",
    repo: `${GH}/subdomain-enum-toolkit`,
    status: "ARSENAL",
    color: "#e879f9",
  },
  {
    id: "urlscan",
    name: "URLScan Web Forensics",
    codename: "URL-A7",
    category: "Arsenal",
    description:
      "Sandboxed URL detonator capturing DOM, redirects, and IOCs — feeds phishing investigations.",
    live: "https://urlscan.io",
    repo: `${GH}/phishing-triage-runbook`,
    status: "ARSENAL",
    color: "#22d3ee",
  },
  {
    id: "mitre",
    name: "MITRE ATT&CK Navigator",
    codename: "ATT-A8",
    category: "Arsenal",
    description:
      "Adversary tactics & techniques matrix mapped against detection coverage and purple-team exercises.",
    live: "https://attack.mitre.org",
    repo: `${GH}/attack-coverage-matrix`,
    status: "ARSENAL",
    color: "#4ade80",
  },
  {
    id: "exploitdb",
    name: "Exploit-DB Archive",
    codename: "EDB-A9",
    category: "Arsenal",
    description:
      "Curated public exploit repository cross-referenced with internal CVE-radar for prioritized patching.",
    live: "https://www.exploit-db.com",
    repo: `${GH}/cve-prioritization-engine`,
    status: "ARSENAL",
    color: "#e879f9",
  },
  {
    id: "gtfobins",
    name: "GTFOBins LOLBins Index",
    codename: "GTF-A10",
    category: "Arsenal",
    description:
      "Living-off-the-land binary index used in privilege-escalation chain analysis on Linux compromise reviews.",
    live: "https://gtfobins.github.io",
    repo: `${GH}/linux-privesc-notes`,
    status: "ARSENAL",
    color: "#22d3ee",
  },
];

// Sentinel comment kept above; closing bracket below is original.
const _ = [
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