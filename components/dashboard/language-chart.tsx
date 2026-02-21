"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { GitHubProfile } from "@/hooks/use-github-data";

const COLORS = [
  "oklch(0.72 0.19 180)",
  "oklch(0.65 0.25 160)",
  "oklch(0.7 0.15 280)",
  "oklch(0.75 0.18 60)",
  "oklch(0.6 0.2 330)",
  "oklch(0.55 0.15 200)",
  "oklch(0.65 0.12 140)",
  "oklch(0.7 0.2 40)",
];

export function LanguageChart({ data }: { data: GitHubProfile }) {
  const languages = data.languages.slice(0, 8);

  if (languages.length === 0) {
    return (
      <div className="rounded-xl bg-card/50 border border-border/50 p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Language Distribution</h3>
        <p className="text-sm text-muted-foreground">No language data available.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">Language Distribution</h3>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={languages}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                dataKey="percentage"
                nameKey="name"
                strokeWidth={2}
                stroke="oklch(0.09 0.005 260)"
              >
                {languages.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.14 0.01 260)",
                  border: "1px solid oklch(0.22 0.015 260)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "oklch(0.95 0.01 250)",
                }}
                formatter={(value: number) => [`${value}%`, "Usage"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-2 w-full">
          {languages.map((lang, i) => (
            <div key={lang.name} className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-xs text-foreground truncate">{lang.name}</span>
              <span className="text-xs text-muted-foreground ml-auto">{lang.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
