"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Calendar, ExternalLink, Rocket, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { GitHubProfile } from "@/hooks/use-github-data";

const typeIcons: Record<string, typeof Trophy> = {
  mentorship: Award,
  program: Rocket,
  fellowship: Trophy,
  internship: Award,
};

export function OpportunitiesPanel({ data }: { data: GitHubProfile }) {
  const { programs, hackathons } = data.opportunities;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
        <Trophy className="w-4 h-4 text-primary" />
        Matching Opportunities
      </h3>

      <div className="mb-6">
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Programs & Fellowships
        </span>
        <div className="mt-3 flex flex-col gap-2">
          {programs.slice(0, 4).map((program, i) => {
            const Icon = typeIcons[program.type] || Rocket;
            return (
              <motion.a
                key={program.name}
                href={program.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.8 + i * 0.05 }}
                className="group flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {program.name}
                    </span>
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-[10px] px-1.5 py-0 border-0",
                        program.status === "active"
                          ? "bg-primary/10 text-primary"
                          : "bg-chart-4/10 text-chart-4"
                      )}
                    >
                      {program.status === "active" ? "Active" : "Upcoming"}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      {program.match}% match
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                    {program.description}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {program.timeline}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
              </motion.a>
            );
          })}
        </div>
      </div>

      <div>
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Relevant Hackathons
        </span>
        <div className="mt-3 grid sm:grid-cols-2 gap-2">
          {hackathons.slice(0, 4).map((hackathon, i) => (
            <motion.a
              key={hackathon.name}
              href={hackathon.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9 + i * 0.05 }}
              className="group p-3 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {hackathon.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                {hackathon.description}
              </p>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-primary/10 text-primary">
                  {hackathon.domain}
                </Badge>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-secondary text-secondary-foreground">
                  {hackathon.difficulty}
                </Badge>
              </div>
              <div className="mt-1.5 text-[10px] text-muted-foreground">
                {hackathon.date} | {hackathon.location}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
