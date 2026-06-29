import { motion } from "framer-motion";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/projects";
import { ExternalLink, Github, Lock, Radio, Zap, Crosshair, Code2 } from "lucide-react";

const statusIcon = {
  LIVE: Radio,
  CLASSIFIED: Lock,
  SIMULATED: Zap,
  ARSENAL: Crosshair,
  SOURCE: Code2,
};

function Card({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = statusIcon[project.status];
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cyber-panel relative group rounded-md p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      style={{
        boxShadow: hovered ? `0 0 40px ${project.color}33, inset 0 0 30px ${project.color}11` : undefined,
        borderColor: hovered ? `${project.color}66` : undefined,
      }}
    >
      {/* corner brackets */}
      <span className="absolute top-2 left-2 w-3 h-3 border-l border-t" style={{ borderColor: project.color }} />
      <span className="absolute top-2 right-2 w-3 h-3 border-r border-t" style={{ borderColor: project.color }} />
      <span className="absolute bottom-2 left-2 w-3 h-3 border-l border-b" style={{ borderColor: project.color }} />
      <span className="absolute bottom-2 right-2 w-3 h-3 border-r border-b" style={{ borderColor: project.color }} />

      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs tracking-widest text-muted-foreground">
          // {project.codename}
        </span>
        <span
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-2 py-1 rounded-sm"
          style={{ background: `${project.color}1a`, color: project.color }}
        >
          <Icon className="w-3 h-3" />
          {project.status}
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold mb-2" style={{ color: project.color }}>
        {project.name}
      </h3>
      <p className="font-mono text-[11px] tracking-wider text-muted-foreground mb-3 uppercase">
        {project.category}
      </p>
      <p className="text-sm text-foreground/80 leading-relaxed mb-6 min-h-[80px]">
        {project.description}
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-border/50">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide hover:text-cyber-cyan transition-colors"
            style={{ color: project.color }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {project.cta ?? "LIVE.exe"}
          </a>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors ml-auto"
        >
          <Github className="w-3.5 h-3.5" />
          SOURCE
        </a>
      </div>
    </motion.div>
  );
}

export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {PROJECTS.map((p, i) => (
        <Card key={p.id} project={p} index={i} />
      ))}
    </div>
  );
}