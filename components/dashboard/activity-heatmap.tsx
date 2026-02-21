"use client";

import { motion } from "framer-motion";
import type { GitHubProfile } from "@/hooks/use-github-data";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

function getIntensity(count: number, max: number): string {
  if (count === 0) return "bg-secondary";
  const ratio = count / Math.max(max, 1);
  if (ratio > 0.75) return "bg-primary";
  if (ratio > 0.5) return "bg-primary/70";
  if (ratio > 0.25) return "bg-primary/40";
  return "bg-primary/20";
}

export function ActivityHeatmap({ data }: { data: GitHubProfile }) {
  const { heatmap } = data.activity;
  const maxCount = Math.max(...heatmap.map((h) => h.count), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-1">Activity Heatmap</h3>
      <p className="text-xs text-muted-foreground mb-4">
        When you are most active (UTC time)
      </p>
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="flex gap-0.5">
            <div className="w-10 flex-shrink-0" />
            {HOURS.filter((_, i) => i % 3 === 0).map((h) => (
              <div
                key={h}
                className="text-[10px] text-muted-foreground text-center"
                style={{ width: `${(100 / 8)}%` }}
              >
                {h.toString().padStart(2, "0")}
              </div>
            ))}
          </div>
          {DAYS.map((day) => (
            <div key={day} className="flex items-center gap-0.5 mt-0.5">
              <span className="w-10 text-[10px] text-muted-foreground flex-shrink-0">
                {day}
              </span>
              <div className="flex-1 flex gap-0.5">
                {HOURS.map((hour) => {
                  const cell = heatmap.find(
                    (h) => h.hour === hour && h.day === day
                  );
                  const count = cell?.count || 0;
                  return (
                    <div
                      key={`${day}-${hour}`}
                      className={`flex-1 aspect-square rounded-sm ${getIntensity(count, maxCount)} transition-colors`}
                      title={`${day} ${hour}:00 - ${count} events`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
          <div className="flex items-center justify-end gap-1.5 mt-3">
            <span className="text-[10px] text-muted-foreground">Less</span>
            <div className="w-3 h-3 rounded-sm bg-secondary" />
            <div className="w-3 h-3 rounded-sm bg-primary/20" />
            <div className="w-3 h-3 rounded-sm bg-primary/40" />
            <div className="w-3 h-3 rounded-sm bg-primary/70" />
            <div className="w-3 h-3 rounded-sm bg-primary" />
            <span className="text-[10px] text-muted-foreground">More</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
