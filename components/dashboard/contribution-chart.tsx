"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import type { GitHubProfile } from "@/hooks/use-github-data";

export function ContributionChart({ data }: { data: GitHubProfile }) {
  const { byDay, byHour, monthly } = data.activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-1">Contribution Patterns</h3>
      <p className="text-xs text-muted-foreground mb-4">
        Activity breakdown by day, hour, and month
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <span className="text-xs text-muted-foreground font-medium">By Day of Week</span>
          <div className="h-40 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byDay}>
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 10, fill: "oklch(0.55 0.02 250)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.14 0.01 260)",
                    border: "1px solid oklch(0.22 0.015 260)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "oklch(0.95 0.01 250)",
                  }}
                />
                <Bar dataKey="count" fill="oklch(0.72 0.19 180)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <span className="text-xs text-muted-foreground font-medium">By Hour (UTC)</span>
          <div className="h-40 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={byHour}>
                <XAxis
                  dataKey="hour"
                  tick={{ fontSize: 10, fill: "oklch(0.55 0.02 250)" }}
                  axisLine={false}
                  tickLine={false}
                  interval={5}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.14 0.01 260)",
                    border: "1px solid oklch(0.22 0.015 260)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "oklch(0.95 0.01 250)",
                  }}
                />
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.19 180)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.72 0.19 180)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="oklch(0.72 0.19 180)"
                  fill="url(#areaGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {monthly.length > 0 && (
        <div className="mt-6">
          <span className="text-xs text-muted-foreground font-medium">Monthly Activity</span>
          <div className="h-40 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly}>
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "oklch(0.55 0.02 250)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.14 0.01 260)",
                    border: "1px solid oklch(0.22 0.015 260)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "oklch(0.95 0.01 250)",
                  }}
                />
                <defs>
                  <linearGradient id="monthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.65 0.25 160)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.65 0.25 160)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="oklch(0.65 0.25 160)"
                  fill="url(#monthGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </motion.div>
  );
}
