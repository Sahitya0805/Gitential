const fs = require('fs');

const file = 'components/compare-dashboard.tsx';
const content = fs.readFileSync(file, 'utf8');

const replacement = `function CompareStatTable({ labels, users }: { labels: { key: string; label: string }[]; users: GitHubProfile[] }) {
  return (
    <div className="overflow-x-auto rounded-[2.5rem] border border-primary/20 bg-card/40 backdrop-blur-2xl shadow-[0_0_50px_-15px_rgba(30,144,255,0.2)]">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-primary/5">
            <th className="p-6 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground border-b border-border/50 italic">Metric Analysis</th>
            {(users || []).map((u, i) => (
              <th
                key={u?.user?.login || i}
                className="p-6 text-xs font-black tracking-[0.2em] border-b border-border/50 italic"
                style={{ color: COLORS[i % COLORS.length], borderBottom: \`2px solid \${COLORS[i % COLORS.length]}40\` }}
              >
                {u?.user?.login || \`User \${i + 1}\`}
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
                <td className="p-6 text-sm font-black text-muted-foreground group-hover:text-primary transition-colors italic">
                  {l.label}
                </td>
                {(users || []).map((u, i) => {
                  const val = (u?.stats as any)?.[l.key] || 0;
                  const isMax = val === maxVal && maxVal > 0;
                  return (
                    <td key={u?.user?.login || i} className="p-6">
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "text-base font-black tracking-tighter tabular-nums transition-all",
                          isMax ? "text-foreground scale-110" : "text-muted-foreground/40"
                        )}>
                          {val.toLocaleString()}
                        </span>
                        {isMax && (
                          <motion.div
                            initial={{ scale: 0, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="flex items-center justify-center p-1.5 rounded-lg bg-accent/20 border border-accent/40 shadow-[0_0_15px_rgba(255,215,0,0.3)]"
                          >
                            <TrendingUp className="w-3.5 h-3.5 text-accent" />
                          </motion.div>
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

        <div className="flex flex-wrap justify-center gap-6 relative z-10">
          {safeResults.map((res, idx) => {
            const data = res?.data as GitHubProfile;
            const error = res?.error;
            const name = (usernames || [])[idx];

            if (error) {
              return (
                <motion.div
                  key={\`error-\${idx}\`}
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
                    Candidate #\${idx + 1}: {name}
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
                key={data?.user?.login || \`card-\${idx}\`}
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
                  boxShadow: \`0 0 60px -20px \${COLORS[idx % COLORS.length]}55\`,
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
                    #\${idx + 1}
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
                          key={p?.user?.login || \`radar-\${i}\`}
                          name={p?.user?.login || \`User \${i + 1}\`}
                          dataKey={p?.user?.login || \`User \${i + 1}\`}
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
                      {p?.user?.login || \`User \${i + 1}\`}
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
                        cursor={{ fill: "oklch(0.16 0.015 260)" }}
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
          </>
        )}
      </div>
    </div>
  );
}`;

const before = content.substring(0, content.indexOf('function MultiCompareView'));
const afterMatch = 'function CompareContent() {';
const after = content.substring(content.indexOf(afterMatch));

fs.writeFileSync(file, before + replacement + '\n\n' + after);
console.log('Successfully restored good working layout.');
