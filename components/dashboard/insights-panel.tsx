"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ArrowUpCircle, CheckCircle, Info, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GitHubProfile } from "@/hooks/use-github-data";

const priorityConfig = {
  high: {
    icon: AlertTriangle,
    bg: "bg-destructive/10",
    text: "text-destructive",
    border: "border-destructive/20",
    label: "High Priority",
  },
  medium: {
    icon: ArrowUpCircle,
    bg: "bg-chart-4/10",
    text: "text-chart-4",
    border: "border-chart-4/20",
    label: "Medium",
  },
  low: {
    icon: CheckCircle,
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/20",
    label: "Tip",
  },
};

export function InsightsPanel({ data }: { data: GitHubProfile }) {
  const { insights } = data;

  if (insights.length === 0) {
    return (
      <div className="rounded-xl bg-card/50 border border-border/50 p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-primary" />
          Growth Insights
        </h3>
        <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10">
          <Info className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-sm text-muted-foreground">
            Your profile looks great! Keep up the excellent work.
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-primary" />
        Growth Insights
        <span className="text-xs text-muted-foreground font-normal ml-auto">
          {insights.length} suggestions
        </span>
      </h3>
      <div className="flex flex-col gap-3">
        {insights.map((insight, i) => {
          const config = priorityConfig[insight.priority];
          const Icon = config.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
              className={cn(
                "p-4 rounded-lg border",
                config.bg,
                config.border
              )}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", config.text)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-foreground">
                      {insight.title}
                    </span>
                    <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", config.bg, config.text)}>
                      {insight.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
