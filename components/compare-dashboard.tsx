"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, ExternalLink, GitCompare, GitFork, MapPin, RefreshCw, Search, Shield, ShieldAlert, Star, TrendingUp, Trophy, Users, X, Zap, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGitHubData, type GitHubProfile } from "@/hooks/use-github-data";
import { LoadingSkeleton, ErrorDisplay } from "@/components/dashboard/loading-skeleton";
import { ScoreRing } from "@/components/dashboard/score-ring";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";

const COLORS = [
  "oklch(0.7 0.18 145)",   // Primary Green
  "oklch(0.85 0.15 140)",  // Accent Green
  "oklch(0.6 0.2 160)",    // Mint Green
  "oklch(0.8 0.12 150)",   // Soft Green
  "oklch(0.5 0.25 140)",   // Deep Green
  "oklch(0.75 0.18 130)",  // Lime Green
  "oklch(0.65 0.2 170)",   // Teal Green
  "oklch(0.82 0.1 160)",   // Pale Green
  "oklch(0.55 0.2 150)",   // Moss Green
  "oklch(0.9 0.12 135)",   // Lightest Green
];

function CompareStatTable({ labels, users }: { labels: { key: string; label: string }[]; users: GitHubProfile[] }) {
  return (
    <div className="overflow-x-auto rounded-[2.5rem] border border-primary/20 bg-card/40 backdrop-blur-2xl shadow-[0_0_50px_-15px_rgba(30,144,255,0.2)]">
      <div className="w-full max-w-[1200px] mx-auto overflow-hidden">
        <table className="w-full text-left border-collapse table-fixed">
          <colgroup>
            <col className="w-[30%]" />
            {(users || []).map((_, i) => (
              <col key={i} className="w-[35%]" />
            ))}
          </colgroup>
          <thead>
            <tr className="bg-primary/5">
              <th className="py-6 px-4 text-center text-xs font-black uppercase tracking-[0.2em] text-muted-foreground border-b border-border/50 italic">Metric Analysis</th>
              {(users || []).map((u, i) => (
                <th
                  key={u?.user?.login || i}
                  className="p-6 text-center text-xs font-black tracking-[0.2em] border-b border-border/50 italic"
                  style={{ color: COLORS[i % COLORS.length], borderBottom: `2px solid ${COLORS[i % COLORS.length]}40` }}
                >
                  {u?.user?.login || `User ${i + 1}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {(labels || []).map((l) => {
              const values = (users || []).map(u => (u?.stats as any)?.[l.key] || 0);
              const maxVal = Math.max(...values);

              return (
                <tr key={l.key} className="group hover:bg-secondary/20 transition-colors relative">
                  <td className="py-6 px-4 text-center text-sm font-black text-muted-foreground group-hover:text-primary transition-colors italic">
                    {l.label}
                  </td>
                  {(users || []).map((u, i) => {
                    const val = (u?.stats as any)?.[l.key] || 0;
                    const isMax = val === maxVal && maxVal > 0;
                    return (
                      <td key={u?.user?.login || i} className="p-6">
                        <div className="flex items-center justify-center gap-3">
                          <span className={cn(
                            "text-base font-black tracking-tighter tabular-nums transition-all",
                            isMax ? "text-foreground scale-110" : "text-muted-foreground/40"
                          )}>
                            {val.toLocaleString()}
                          </span>
                          {isMax ? (
                            <motion.div
                              initial={{ scale: 0, rotate: -20 }}
                              animate={{ scale: 1, rotate: 0 }}
                              className="flex items-center justify-center p-1.5 rounded-lg bg-accent/20 border border-accent/40 shadow-[0_0_15px_rgba(255,215,0,0.3)] w-7 h-7"
                            >
                              <TrendingUp className="w-3.5 h-3.5 text-accent" />
                            </motion.div>
                          ) : (
                            <div className="w-7 h-7" />
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MultiCompareView({ results, usernames }: { results: any[]; usernames: string[] }) {
  const safeResults = results || [];
  const profiles = safeResults.map(r => r?.data).filter(Boolean) as GitHubProfile[];

  const radarData = [
    { metric: "Consistency" },
    { metric: "Impact" },
    { metric: "Diversity" },
    { metric: "Collaboration" },
  ].map(m => {
    const entry: any = { metric: m.metric };
    (profiles || []).forEach(p => {
      if (!p?.user?.login || !p?.stats) return;
      const scoreKey = m.metric.toLowerCase() + "Score";
      entry[p?.user?.login] = (p?.stats as any)?.[scoreKey] || 0;
    });
    return entry;
  });

  return (
    <div className="flex flex-col gap-8">
      <div className="relative group/grid">
        {/* Extreme Background Glows */}
        <div className="absolute -inset-20 bg-primary/10 blur-[100px] opacity-0 group-hover/grid:opacity-100 transition-opacity duration-1000 pointer-events-none" />

        <div className="flex flex-wrap justify-center gap-6 relative z-10 w-full max-w-[1200px] mx-auto">
          {safeResults.map((res, idx) => {
            const data = res?.data as GitHubProfile;
            const error = res?.error;
            const name = (usernames || [])[idx];

            if (error) {
              return (
                <motion.div
                  key={`error-${idx}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] border border-destructive/20 bg-destructive/5 backdrop-blur-3xl text-center gap-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
                    <X className="w-8 h-8 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-destructive">Error Loading</h3>
                    <p className="text-xs font-medium text-muted-foreground mt-1 max-w-[200px]">
                      {error.message === "Failed to fetch" ? "Rate limit reached or user not found" : error.message}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] font-black italic text-muted-foreground uppercase tracking-widest">
                    Candidate #${idx + 1}: {name}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => res.mutate()}
                      className="px-4 py-2 rounded-xl bg-destructive/10 border border-destructive/20 hover:bg-destructive/20 text-destructive text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Retry
                    </button>
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent("open-token-setup"))}
                      className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                      <Shield className="w-3 h-3" />
                      Quick Fix
                    </button>
                  </div>
                  <p className="mt-3 text-[9px] text-muted-foreground uppercase font-medium tracking-tighter opacity-60">
                    ProTip: Activate <span className="text-primary italic font-black">Infinity Mode</span> to bypass limits
                  </p>
                </motion.div>
              );
            }

            if (!data) return null;

            return (
              <motion.div
                key={data?.user?.login || `card-${idx}`}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 8,
                  rotateX: -8,
                  transition: { duration: 0.2 }
                }}
                transition={{
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 300,
                  damping: 15
                }}
                className="group relative flex flex-col items-center p-8 rounded-[2.5rem] engraved-box backdrop-blur-3xl hover:border-primary/50 transition-all duration-500 overflow-hidden"
                style={{
                  boxShadow: `0 0 60px -20px ${COLORS[idx % COLORS.length]}55`,
                  perspective: "1000px"
                }}
              >
                {(data as any).isGhost && (
                  <div className="absolute top-0 right-0 left-0 z-30 flex items-center justify-center gap-1.5 py-1.5 bg-destructive/80 border-b border-destructive/20 text-white text-[9px] font-black uppercase tracking-[0.2em] shadow-lg">
                    <ShieldAlert className="w-3 h-3" />
                    API Rate Limited - Ghost Mode Active
                  </div>
                )}
                {/* Dynamic Background Glow */}
                <div
                  className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-10 group-hover:opacity-30 transition-opacity duration-1000"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />

                <div className="relative mb-6">
                  <div
                    className="absolute -inset-2 rounded-[2rem] blur-md opacity-40 group-hover:opacity-100 transition-opacity animate-pulse"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <img
                    src={data?.user?.avatar_url}
                    alt={data?.user?.login}
                    className="relative w-28 h-28 rounded-[2rem] border-2 border-white/10 shadow-2xl z-10"
                    crossOrigin="anonymous"
                  />
                  <motion.div
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-2xl bg-background border-2 border-white/10 flex items-center justify-center text-sm font-black italic shadow-2xl z-20"
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    style={{ color: COLORS[idx % COLORS.length] }}
                  >
                    #{idx + 1}
                  </motion.div>
                </div>

                <div className="text-center space-y-1">
                  <h2 className="text-xl font-black tracking-tighter text-foreground group-hover:text-primary transition-colors">
                    {data?.user?.name || data?.user?.login || "Candidate"}
                  </h2>
                  <a
                    href={data?.user?.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-black tracking-widest opacity-60 hover:opacity-100 hover:underline transition-all"
                    style={{ color: COLORS[idx % COLORS.length] }}
                  >
                    @{data?.user?.login}
                  </a>
                </div>

                <div className="mt-8 w-full flex justify-center scale-110 transition-transform group-hover:scale-125">
                  <ScoreRing
                    score={data?.stats?.overallScore || 0}
                    label="BATTLE SCORE"
                    size={100}
                    strokeWidth={8}
                    color={COLORS[idx % COLORS.length]}
                  />
                </div>

                {/* Bottom Stats Quick View */}
                <div className="mt-8 pt-6 border-t border-white/5 w-full grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Repos</p>
                    <p className="text-sm font-black">{data?.stats?.totalRepos || 0}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stars</p>
                    <p className="text-sm font-black">{data?.stats?.totalStars || 0}</p>
                  </div>
                </div>

                {/* Ghost Mode Overlay/Action */}
                {(data as any).isGhost && (
                  <div className="mt-6 w-full px-4">
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent("open-token-setup"))}
                      className="w-full py-3 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group/ghost shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                    >
                      <Shield className="w-3.5 h-3.5 group-hover/ghost:animate-pulse" />
                      Initialize Data
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {profiles.length > 0 && (
          <>
            {/* Head-to-Head Comparison Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" />
                Metrics Matrix
              </h3>
              <CompareStatTable
                labels={[
                  { key: "totalRepos", label: "Public Repositories" },
                  { key: "totalStars", label: "Stars Received" },
                  { key: "totalForks", label: "Forks Generated" },
                  { key: "totalFollowers", label: "Followers Count" },
                  { key: "consistencyScore", label: "Consistency Score" },
                  { key: "diversityScore", label: "Diversity Score" },
                  { key: "impactScore", label: "Impact Score" },
                  { key: "collaborationScore", label: "Collaboration" },
                ]}
                users={profiles}
              />
            </motion.div>

            {/* Radar Comparison */}
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="rounded-2xl bg-card/30 border border-border/50 p-6 backdrop-blur-sm"
              >
                <h3 className="text-sm font-bold text-foreground mb-6 uppercase tracking-widest text-muted-foreground">Skill Distribution</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="oklch(0.2 0.015 260)" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: "oklch(0.55 0.02 250)", fontSize: 12, fontWeight: 600 }} />
                      {(profiles || []).map((p, i) => (
                        <Radar
                          key={p?.user?.login || `radar-${i}`}
                          name={p?.user?.login || `User ${i + 1}`}
                          dataKey={p?.user?.login || `User ${i + 1}`}
                          stroke={COLORS[i % COLORS.length]}
                          fill={COLORS[i % COLORS.length]}
                          fillOpacity={0.1}
                          strokeWidth={3}
                        />
                      ))}
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "oklch(0.12 0.015 260)",
                          border: "1px solid oklch(0.2 0.015 260)",
                          borderRadius: "12px",
                          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {(profiles || []).map((p, i) => (
                    <span key={p?.user?.login || i} className="flex items-center gap-1.5 text-xs font-bold" style={{ color: COLORS[i % COLORS.length] }}>
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      {p?.user?.login || `User ${i + 1}`}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Total Events Comparison */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="rounded-2xl bg-card/30 border border-border/50 p-6 backdrop-blur-sm"
              >
                <h3 className="text-sm font-bold text-foreground mb-6 uppercase tracking-widest text-muted-foreground">Recent Activity Volume</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={(profiles || []).map(p => ({ name: p?.user?.login || "User", events: p?.activity?.totalEvents || 0 }))}>
                      <XAxis dataKey="name" tick={{ fill: "oklch(0.55 0.02 250)", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip
                        cursor={{ fill: "rgba(255,255,255,0.05)" }}
                        contentStyle={{
                          backgroundColor: "oklch(0.12 0.015 260)",
                          border: "1px solid oklch(0.2 0.015 260)",
                          borderRadius: "12px",
                        }}
                      />
                      <Bar dataKey="events" radius={[10, 10, 0, 0]}>
                        {(profiles || []).map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>
            {/* AI Review Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8"
            >
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                AI Review
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {(profiles || []).map((p, i) => (
                  <div key={p?.user?.login || i} className="p-6 rounded-[2rem] bg-card/30 border border-border/50 backdrop-blur-sm relative overflow-hidden group hover:border-primary/30 transition-colors">
                    <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
                      <img src={p?.user?.avatar_url} alt={p?.user?.login} className="w-10 h-10 rounded-xl border border-white/10" crossOrigin="anonymous" />
                      <h4 className="font-black italic text-lg" style={{ color: COLORS[i % COLORS.length] }}>{p?.user?.login}</h4>
                    </div>
                    <div className="space-y-5">
                      {p?.insights?.slice(0, 3).map((insight: any, j: number) => (
                        <div key={j} className="bg-secondary/20 p-4 rounded-xl border border-white/5">
                          <div className="text-[10px] uppercase tracking-widest font-black mb-1 opacity-80" style={{ color: COLORS[i % COLORS.length] }}>
                            {insight.category}
                          </div>
                          <p className="text-sm font-bold text-foreground leading-tight">{insight.title}</p>
                          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{insight.description}</p>
                        </div>
                      ))}
                      {(!p?.insights || p.insights.length === 0) && (
                        <p className="text-sm text-muted-foreground italic text-center py-4">No AI insights available.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user: authUser } = useAuth();

  const userParams = [
    searchParams.get("user1"),
    searchParams.get("user2"),
    searchParams.get("user3"),
    searchParams.get("user4"),
    searchParams.get("user5"),
    searchParams.get("user6"),
    searchParams.get("user7"),
    searchParams.get("user8"),
    searchParams.get("user9"),
    searchParams.get("user10"),
  ].filter(Boolean) as string[];

  const [usernames, setUsernames] = useState<string[]>(
    userParams.length > 0 ? userParams : [authUser?.username || "", ""]
  );

  const [isMounted, setIsMounted] = useState(false);

  // Sync internal state with URL params when They change
  useEffect(() => {
    setIsMounted(true);
    if (userParams.length > 0) {
      setUsernames(userParams);
    }
  }, [searchParams]); // Trigger on searchParams change

  // Call hooks at the top level for a fixed maximum of 10 potential users
  // to comply with Rules of Hooks (don't call hooks in a loop)
  const res1 = useGitHubData(usernames[0] || null);
  const res2 = useGitHubData(usernames[1] || null);
  const res3 = useGitHubData(usernames[2] || null);
  const res4 = useGitHubData(usernames[3] || null);
  const res5 = useGitHubData(usernames[4] || null);
  const res6 = useGitHubData(usernames[5] || null);
  const res7 = useGitHubData(usernames[6] || null);
  const res8 = useGitHubData(usernames[7] || null);
  const res9 = useGitHubData(usernames[8] || null);
  const res10 = useGitHubData(usernames[9] || null);

  const results = [res1, res2, res3, res4, res5, res6, res7, res8, res9, res10].slice(0, usernames.length);
  const isLoading = results.some(r => r.isLoading);
  const profiles = results.map(r => r.data).filter(Boolean) as GitHubProfile[];

  if (!isMounted) return null;

  function handleUpdateUser(index: number, val: string) {
    const next = [...usernames];
    next[index] = val;
    setUsernames(next);
  }

  function handleAddUser() {
    if (usernames.length < 3) {
      setUsernames([...usernames, ""]);
    }
  }

  function handleRemoveUser(index: number) {
    if (usernames.length > 1) {
      setUsernames(usernames.filter((_, i) => i !== index));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = usernames
      .filter(u => u.trim())
      .map((u, i) => `user${i + 1}=${encodeURIComponent(u.trim())}`)
      .join("&");
    if (query) {
      router.push(`/compare?${query}`);
    }
  }

  return (
    <div className="w-full px-4 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-20 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter italic uppercase leading-none">
          <span className="text-foreground">Battle</span><br />
          <span className="text-primary extreme-glow inline-block hover:scale-110 transition-transform cursor-default">Analysis</span>
        </h1>
        <p className="mt-8 text-muted-foreground max-w-2xl mx-auto font-black uppercase tracking-[0.3em] text-xs italic">
          Compare up to <span className="text-accent underline decoration-2 underline-offset-4">3 elite profiles</span> side-by-side
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="w-full max-w-5xl mx-auto mb-12 space-y-6">
        <div className="flex flex-col items-center justify-center gap-6 bg-secondary/10 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-md shadow-2xl">
          <div className="flex flex-wrap justify-center items-center gap-4 w-full">
            {(usernames || []).map((name, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="relative group w-full sm:w-[220px]">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => handleUpdateUser(i, e.target.value)}
                    placeholder={`Candidate ${i + 1}`}
                    className="w-full px-5 py-3.5 rounded-[1.25rem] bg-secondary/30 border-2 border-border/50 focus:border-primary/30 transition-all text-sm font-black italic tracking-wider outline-none text-center"
                    style={{
                      boxShadow: name ? `0 0 20px -5px ${COLORS[i % COLORS.length]}44` : 'none',
                      borderColor: name ? `${COLORS[i % COLORS.length]}44` : ''
                    }}
                  />
                  {usernames.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveUser(i)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 shadow-lg"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {i < usernames.length - 1 && (
                  <span className="hidden sm:block text-[10px] font-black italic text-muted-foreground/40 uppercase tracking-[0.3em]">VS</span>
                )}
              </div>
            ))}
          </div>
          {usernames.length < 3 && (
            <button
              type="button"
              onClick={handleAddUser}
              className="px-8 py-3 rounded-2xl border-2 border-dashed border-border/30 hover:border-primary/50 text-muted-foreground hover:text-primary transition-all text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10"
            >
              <Users className="w-4 h-4" />
              Recruit
            </button>
          )}
        </div>
        <div className="flex justify-center mt-6">
          <Button
            type="submit"
            size="lg"
            className="px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-black uppercase italic tracking-[0.2em] shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] hover:scale-110 active:scale-95 transition-all text-base group"
            disabled={isLoading}
          >
            {isLoading ? "Analyzing..." : "Battle Analysis"}
            <Zap className="w-5 h-5 ml-2.5 group-hover:animate-pulse fill-current" />
          </Button>
        </div>
      </form>

      {userParams.length === 0 && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-24 h-24 rounded-3xl bg-secondary/30 flex items-center justify-center border border-border mb-6">
            <GitCompare className="w-10 h-10 text-primary animate-float" />
          </div>
          <h2 className="text-2xl font-black italic uppercase">Ready for Analysis?</h2>
          <p className="mt-4 text-muted-foreground max-w-sm font-medium">
            Enter common identifiers above to cross-reference multiple developer entities.
          </p>
        </motion.div>
      )}

      {isLoading && !results.some(r => r.data || r.error) && <LoadingSkeleton />}

      {results.some(r => r.data || r.error) && (
        <div className={cn("transition-opacity duration-500", isLoading && "opacity-40 pointer-events-none blur-sm grayscale-[0.5]")}>
          <MultiCompareView results={results} usernames={usernames} />
        </div>
      )}
    </div>
  );
}

export function CompareDashboard() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <CompareContent />
    </Suspense>
  );
}
