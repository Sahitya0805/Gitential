"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork, AlertCircle, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { GitHubProfile } from "@/hooks/use-github-data";

export function TopRepos({ data }: { data: GitHubProfile }) {
  const repos = data.topRepos;

  if (repos.length === 0) {
    return (
      <div className="rounded-xl bg-card/50 border border-border/50 p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Top Repositories</h3>
        <p className="text-sm text-muted-foreground">No repositories found.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">Top Repositories</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {repos.map((repo, i) => (
          <motion.a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
            className="group p-4 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold text-foreground group-hover:text-primary truncate transition-colors">
                {repo.name}
              </h4>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            {repo.description && (
              <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {repo.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="w-3 h-3" />
                {repo.forks}
              </span>
              {repo.issues > 0 && (
                <span className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {repo.issues}
                </span>
              )}
            </div>
            {repo.topics && repo.topics.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1">
                {repo.topics.slice(0, 3).map((topic) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-0"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            )}
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
