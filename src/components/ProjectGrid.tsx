import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROJECTS, type Project } from "@/lib/projects";
import { ExternalLink, Github, Lock, Radio, Zap, Crosshair, Code2, X, ImageOff } from "lucide-react";

const statusIcon = {
  LIVE: Radio, CLASSIFIED: Lock, SIMULATED: Zap, ARSENAL: Crosshair, SOURCE: Code2,
};

function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const Icon = statusIcon[project.status];
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cyber-panel relative group rounded-md p-6 overflow-hidden transition-transform duration-300 hover:-translate-y-1 text-left"
      style={{
        boxShadow: hovered ? `0 0 40px ${project.color}33, inset 0 0 30px ${project.color}11` : undefined,
        borderColor: hovered ? `${project.color}66` : undefined,
      }}
    >
      <span className="absolute top-2 left-2 w-3 h-3 border-l border-t" style={{ borderColor: project.color }} />
      <span className="absolute top-2 right-2 w-3 h-3 border-r border-t" style={{ borderColor: project.color }} />
      <span className="absolute bottom-2 left-2 w-3 h-3 border-l border-b" style={{ borderColor: project.color }} />
      <span className="absolute bottom-2 right-2 w-3 h-3 border-r border-b" style={{ borderColor: project.color }} />

      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs tracking-widest text-muted-foreground">// {project.codename}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-2 py-1 rounded-sm"
          style={{ background: `${project.color}1a`, color: project.color }}>
          <Icon className="w-3 h-3" />{project.status}
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold mb-2" style={{ color: project.color }}>{project.name}</h3>
      <p className="font-mono text-[11px] tracking-wider text-muted-foreground mb-3 uppercase">{project.category}</p>
      <p className="text-sm text-foreground/80 leading-relaxed mb-6 min-h-[80px]">{project.description}</p>

      <div className="flex items-center gap-3 pt-4 border-t border-border/50">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide" style={{ color: project.color }}>
          <ExternalLink className="w-3.5 h-3.5" />
          VIEW_DETAILS
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-muted-foreground ml-auto">
          <Github className="w-3.5 h-3.5" />SOURCE
        </span>
      </div>
    </motion.button>
  );
}

function ProjectImage({ src, color }: { src: string; color: string }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <div className="w-full aspect-video rounded-sm border flex items-center justify-center text-muted-foreground"
        style={{ borderColor: `${color}33`, background: `${color}0a` }}>
        <div className="flex flex-col items-center gap-2 font-mono text-xs">
          <ImageOff className="w-5 h-5" /> PREVIEW_UNAVAILABLE
        </div>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setBroken(true)}
      className="w-full aspect-video object-cover rounded-sm border"
      style={{ borderColor: `${color}44` }}
    />
  );
}

function DetailModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  const Icon = statusIcon[project.status];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-full flex items-start justify-center p-4 md:p-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="cyber-panel relative w-full max-w-4xl rounded-md p-6 md:p-10"
          style={{ borderColor: `${project.color}66`, boxShadow: `0 0 60px ${project.color}22` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-sm border flex items-center justify-center hover:bg-white/5"
            style={{ borderColor: `${project.color}66`, color: project.color }}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="font-mono text-xs tracking-widest text-muted-foreground">// {project.codename}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-2 py-1 rounded-sm"
                style={{ background: `${project.color}1a`, color: project.color }}>
                <Icon className="w-3 h-3" />{project.status}
              </span>
              <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-sm border text-muted-foreground"
                style={{ borderColor: `${project.color}33` }}>{project.category}</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-3" style={{ color: project.color }}>
              {project.name}
            </h2>
            <p className="text-base text-foreground/85 leading-relaxed">{project.details}</p>
          </div>

          <div className="mb-8">
            <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-3">// SNAPSHOTS</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.images.map((src) => (
                <ProjectImage key={src} src={src} color={project.color} />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-3">// MY_CONTRIBUTIONS</div>
              <ul className="space-y-2">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-foreground/85">
                    <span style={{ color: project.color }}>▸</span><span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-widest text-muted-foreground mb-3">// STACK</div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="font-mono text-[11px] px-2 py-1 rounded-sm border"
                    style={{ borderColor: `${project.color}55`, color: project.color, background: `${project.color}0f` }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/50">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wide px-3 py-2 rounded-sm border"
                style={{ borderColor: `${project.color}66`, color: project.color, background: `${project.color}0f` }}>
                <ExternalLink className="w-3.5 h-3.5" />{project.cta ?? "LIVE.exe"}
              </a>
            )}
            <a href={project.repo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wide px-3 py-2 rounded-sm border border-border hover:border-foreground/40 text-foreground/80">
              <Github className="w-3.5 h-3.5" />GITHUB_REPO
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ProjectGrid() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((p, i) => (
          <Card key={p.id} project={p} index={i} onOpen={() => setActive(p)} />
        ))}
      </div>
      <AnimatePresence>
        {active && <DetailModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
}
