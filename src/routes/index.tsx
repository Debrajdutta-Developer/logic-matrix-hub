import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import ProjectGrid from "@/components/ProjectGrid";
import QuantumConsole from "@/components/QuantumConsole";
import { Github, Terminal, Shield, Cpu, Network, Fingerprint, FileText, Bot } from "lucide-react";

const Hero3D = lazy(() => import("@/components/Hero3D"));
const CyberRobot = lazy(() => import("@/components/CyberRobot"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Debraj Dutta — The Ghost | Identity Architect & Strategic Operator" },
      {
        name: "description",
        content:
          "Portfolio of Debraj Dutta (The Ghost) — Strategic Operator, Identity Architect, and architect of quantum-safe ecosystems, behavioral normalization, and zero-trust infrastructure.",
      },
      { property: "og:title", content: "Debraj Dutta — The Ghost" },
      {
        property: "og:description",
        content:
          "Cybersecurity, Identity Architecture, and Quantum-Safe ecosystems. Live 3D portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FRAMEWORKS = [
  { icon: Fingerprint, name: "Behavioral Normalization", code: "BN-Δ" },
  { icon: Network, name: "Identity Supply Chain Mastery", code: "ISC-Ω" },
  { icon: Cpu, name: "Architectural Logic", code: "AL-Φ" },
  { icon: Shield, name: "Strategic Magnetism", code: "SM-Ψ" },
];

function Index() {
  const [sessionId, setSessionId] = useState("00000000");
  useEffect(() => {
    setSessionId(Math.random().toString(16).slice(2, 10).toUpperCase());
  }, []);
  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden">
      {/* nav */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/40 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-sm">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span className="text-cyber-cyan text-glow">root@ghost</span>
            <span className="text-muted-foreground">:~$</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-widest text-muted-foreground">
            <a href="#frameworks" className="hover:text-cyber-cyan transition-colors">FRAMEWORKS</a>
            <a href="#projects" className="hover:text-cyber-cyan transition-colors">PROJECTS</a>
            <a href="#agent" className="hover:text-cyber-cyan transition-colors">AGENT</a>
            <a href="#console" className="hover:text-cyber-cyan transition-colors">CONSOLE</a>
            <a href="#contact" className="hover:text-cyber-cyan transition-colors">CONTACT</a>
          </nav>
          <a
            href="/resume.png"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 cyber-border rounded-sm text-cyber-green hover:bg-cyber-green/10 transition-colors mr-2"
          >
            <FileText className="w-3.5 h-3.5" />
            RESUME
          </a>
          <a
            href="https://github.com/Debrajdutta-Developer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 cyber-border rounded-sm hover:bg-cyber-cyan/10 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GITHUB</span>
          </a>
        </div>
      </header>

      {/* hero */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <Hero3D />
          </Suspense>
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-mono text-xs tracking-[0.3em] text-cyber-green mb-6"
          >
            // SESSION_ID :: 0x{sessionId} :: AUTHENTICATED
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
          >
            <span className="text-foreground">DEBRAJ</span>
            <br />
            <span className="text-cyber-cyan text-glow">DUTTA</span>
            <span className="text-cyber-magenta">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-2xl space-y-3"
          >
            <p className="font-mono text-sm md:text-base text-cyber-green tracking-wide">
              codename: <span className="text-glow-green">"The Ghost"</span>
            </p>
            <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
              Strategic Operator & Identity Architect.
              <br />
              <span className="text-muted-foreground italic">
                The Godfather of Logic and Architectural Warfare.
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4 pointer-events-auto"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyber-cyan text-primary-foreground font-mono text-sm tracking-wider hover:bg-cyber-cyan/90 transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
            >
              ▸ ENTER_MATRIX
            </a>
            <a
              href="#console"
              className="inline-flex items-center gap-2 px-6 py-3 cyber-border font-mono text-sm tracking-wider text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
            >
              ◇ LIVE_REPOS
            </a>
            <a
              href="/resume.png"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 cyber-border font-mono text-sm tracking-wider text-cyber-green hover:bg-cyber-green/10 transition-colors"
            >
              <FileText className="w-4 h-4" />
              OPEN_RESUME
            </a>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground animate-pulse">
          ▼ SCROLL_DOWN
        </div>
      </section>

      {/* frameworks */}
      <section id="frameworks" className="relative py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-2">
            // 01 :: CORE_FRAMEWORKS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Operational <span className="text-cyber-cyan text-glow">Doctrines</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FRAMEWORKS.map((f, i) => (
            <motion.div
              key={f.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="cyber-panel rounded-md p-6 group hover:border-cyber-cyan/60 transition-all"
            >
              <f.icon className="w-8 h-8 text-cyber-cyan mb-4 group-hover:text-glow transition-all" />
              <div className="font-mono text-[10px] tracking-widest text-cyber-green mb-2">
                {f.code}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {f.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* projects */}
      <section id="projects" className="relative py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-2">
              // 02 :: PROJECT_MATRIX
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Deployed <span className="text-cyber-cyan text-glow">Modules</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground max-w-md">
            Production-grade security & web modules. Live endpoints, classified
            architectures, and simulated post-quantum systems.
          </p>
        </motion.div>
        <ProjectGrid />
      </section>

      {/* interactive robot */}
      <section id="agent" className="relative py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-2">
              // 03 :: INTERACTIVE_AGENT
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold flex items-center gap-3">
              <Bot className="w-9 h-9 text-cyber-cyan" />
              Ghost <span className="text-cyber-cyan text-glow">Bot</span>
            </h2>
          </div>
        </motion.div>
        <Suspense fallback={<div className="cyber-panel h-[420px] rounded-md" />}>
          <CyberRobot />
        </Suspense>
      </section>

      {/* live github console */}
      <section id="console" className="relative py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-2">
            // 04 :: REALTIME_TELEMETRY
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Live <span className="text-cyber-cyan text-glow">Git Stream</span>
          </h2>
        </motion.div>
        <QuantumConsole />
      </section>

      {/* contact / footer */}
      <footer id="contact" className="relative py-20 px-6 border-t border-border/40 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-2">
            // ESTABLISH_CONNECTION
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Initiate <span className="text-cyber-magenta">Handshake</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mb-8">
            Open to architectural warfare consulting, identity systems design, and
            quantum-safe infrastructure engagements.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/resume.png"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 cyber-border rounded-sm font-mono text-sm text-cyber-green hover:bg-cyber-green/10 transition-colors"
            >
              <FileText className="w-4 h-4" />
              VIEW_RESUME
            </a>
            <a
              href="https://github.com/Debrajdutta-Developer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 cyber-border rounded-sm font-mono text-sm hover:bg-cyber-cyan/10 transition-colors"
            >
              <Github className="w-4 h-4" />
              github.com/Debrajdutta-Developer
            </a>
          </div>
          <div className="mt-16 pt-8 border-t border-border/40 flex flex-wrap justify-between gap-4 font-mono text-[10px] tracking-widest text-muted-foreground">
            <span>© {new Date().getFullYear()} DEBRAJ_DUTTA :: THE_GHOST</span>
            <span className="text-cyber-green animate-flicker">● SYSTEM_ONLINE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
