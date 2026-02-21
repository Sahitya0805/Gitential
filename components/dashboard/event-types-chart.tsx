"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { GitHubProfile } from "@/hooks/use-github-data";

const eventLabels: Record<string, string> = {
  PushEvent: "Pushes",
  PullRequestEvent: "Pull Requests",
  IssuesEvent: "Issues",
  IssueCommentEvent: "Comments",
  CreateEvent: "Creates",
  DeleteEvent: "Deletes",
  WatchEvent: "Stars",
  ForkEvent: "Forks",
  PullRequestReviewEvent: "Reviews",
  ReleaseEvent: "Releases",
  PullRequestReviewCommentEvent: "PR Comments",
};

const eventColors = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
  "bg-primary/60",
  "bg-accent/60",
];

export function EventTypesChart({ data }: { data: GitHubProfile }) {
  const types = Object.entries(data.activity.eventTypes)
    .map(([type, count]) => ({
      type,
      label: eventLabels[type] || type.replace("Event", ""),
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);

  const maxCount = Math.max(...types.map((t) => t.count), 1);

  if (types.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-1">Event Breakdown</h3>
      <p className="text-xs text-muted-foreground mb-4">
        {data.activity.totalEvents} total events
      </p>
      <div className="flex flex-col gap-3">
        {types.map((item, i) => (
          <div key={item.type} className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-24 truncate text-right">
              {item.label}
            </span>
            <div className="flex-1 h-6 bg-secondary rounded-md overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.count / maxCount) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                className={cn("h-full rounded-md", eventColors[i % eventColors.length])}
              />
            </div>
            <span className="text-xs font-medium text-foreground w-8 text-right">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
