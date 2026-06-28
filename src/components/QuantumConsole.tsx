import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { GithubRepo } from "@/lib/projects";
import { Github, ExternalLink, Star, GitBranch } from "lucide-react";

const GH_USER = "Debrajdutta-Developer";

export default function QuantumConsole() {
  const [repos, setRepos] = useState<GithubRepo[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=12`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: GithubRepo[]) => setRepos(data))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="cyber-panel rounded-md p-6 md:p-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green mb-1">
            // LIVE_FEED :: GITHUB_API
          </div>
          <h3 className="font-display text-2xl text-cyber-cyan text-glow">
            Quantum Console
          </h3>
        </div>
        <a
          href={`https://github.com/${GH_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wide px-3 py-2 cyber-border rounded-sm hover:bg-cyber-cyan/10 transition-colors"
        >
          <Github className="w-4 h-4" />
          @{GH_USER}
        </a>
      </div>

      {error && (
        <div className="font-mono text-xs text-destructive">
          [ERR] Could not pull repo manifest: {error}
        </div>
      )}
      {!repos && !error && (
        <div className="font-mono text-xs text-muted-foreground animate-flicker">
          [SYNC] Fetching repository telemetry...
        </div>
      )}

      {repos && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {repos.map((r, i) => (
            <motion.a
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="block p-4 rounded-sm border border-border/60 hover:border-cyber-cyan/60 hover:bg-cyber-cyan/5 transition-all group"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-mono text-sm text-cyber-cyan truncate group-hover:text-glow">
                  {r.name}
                </span>
                {r.homepage && (
                  <ExternalLink className="w-3 h-3 text-cyber-green shrink-0" />
                )}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3 min-h-[32px]">
                {r.description || "// no description"}
              </p>
              <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground">
                {r.language && (
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-cyber-green" />
                    {r.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3" /> {r.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1 ml-auto">
                  <GitBranch className="w-3 h-3" />
                  {new Date(r.updated_at).toLocaleDateString()}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  );
}