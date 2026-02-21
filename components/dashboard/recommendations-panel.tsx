"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { GitHubProfile } from "@/hooks/use-github-data";

const difficultyColors: Record<string, string> = {
  Beginner: "bg-primary/10 text-primary",
  Intermediate: "bg-chart-4/10 text-chart-4",
  Advanced: "bg-chart-5/10 text-chart-5",
};

export function RecommendationsPanel({ data }: { data: GitHubProfile }) {
  const { projects, topics } = data.recommendations;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
        <Compass className="w-4 h-4 text-primary" />
        Recommended Projects
      </h3>

      <div className="flex flex-col gap-3">
        {projects.map((project, i) => (
          <motion.a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
            className="group flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all"
          >
            <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.name}
                </span>
                <Badge
                  variant="secondary"
                  className={`text-[10px] px-1.5 py-0 border-0 ${difficultyColors[project.difficulty] || "bg-secondary text-secondary-foreground"}`}
                >
                  {project.difficulty}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {project.reason}
              </p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>
        ))}
      </div>

      {topics.length > 0 && (
        <div className="mt-5">
          <span className="text-xs text-muted-foreground font-medium">Your Topic Interests</span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {topics.map((topic) => (
              <Badge
                key={topic}
                variant="outline"
                className="text-xs border-border text-foreground"
              >
                {topic}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
