"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Calendar, ExternalLink, Rocket, Trophy, Search, Sparkles, Code2, GitMerge, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { GitHubProfile } from "@/hooks/use-github-data";
import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const typeIcons: Record<string, typeof Trophy> = {
  mentorship: Award,
  program: Rocket,
  fellowship: Trophy,
  internship: Award,
};

export function OpportunitiesPanel({ data }: { data: GitHubProfile }) {
  const { programs, hackathons } = data.opportunities;
  const [searchQuery, setSearchQuery] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<{ title: string; strategy: string[]; matchScore: number } | null>(null);

  const filteredPrograms = useMemo(() => {
    if (!searchQuery) return programs;
    return programs.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [programs, searchQuery]);

  const filteredHackathons = useMemo(() => {
    if (!searchQuery) return hackathons;
    return hackathons.filter(h =>
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.domain.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [hackathons, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setAnalyzing(true);
    setAnalysis(null);

    // Mock AI Analysis Delay
    setTimeout(() => {
      const topLang = data.languages?.[0]?.name || "various languages";
      const repoCount = data.stats?.totalRepos || 0;
      const isBeginner = repoCount < 10;

      const strategies = [
        `Since your primary language is ${topLang}, look for issues in this project tagged with 'good first issue' or 'help wanted' that match your stack.`,
        isBeginner
          ? `With ${repoCount} public repositories, you are building a good foundation.Start by fixing small bugs or improving documentation to get your foot in the door.`
          : `Your active profile(${repoCount} repositories) shows strong experience.You can confidently tackle core feature requests or architectural improvements in this project.`,
        `Your recent activity indicates ${data.activity?.totalEvents || 0} events.Consistent contributions over the next 3 weeks will significantly boost your visibility to the maintainers of ${searchQuery}.`
      ];

      setAnalysis({
        title: searchQuery,
        strategy: strategies,
        matchScore: Math.floor(Math.random() * 30) + 60, // random 60-90% match
      });
      setAnalyzing(false);
    }, 1500);
  };

  const handleClear = () => {
    setSearchQuery("");
    setAnalysis(null);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Trophy className="w-4 h-4 text-primary" />
          Open Source
        </h3>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search open source projects/competitions..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value === "") {
                setAnalysis(null);
              }
            }}
            className="pl-9 pr-10 bg-secondary/50 border-border/50 focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <Button disabled={analyzing || !searchQuery.trim()} type="submit" variant="secondary" className="hover:text-primary transition-colors">
          {analyzing ? <span className="animate-pulse">Analyzing...</span> : "Analyze"}
        </Button>
      </form>

      {analysis ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 rounded-[1.5rem] bg-secondary/20 border border-primary/20 p-5 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-black text-lg text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Cracking {analysis.title}
            </h4>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              {analysis.matchScore}% Match
            </Badge>
          </div>

          <div className="space-y-4">
            <p className="text-xs text-muted-foreground italic border-b border-border/50 pb-3">
              AI Analysis based on your GitHub trajectory and tech stack:
            </p>
            {analysis.strategy.map((step, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs text-foreground/90 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-border/50 flex flex-col items-center justify-center gap-2">
              <span className="text-[10px] text-muted-foreground italic">Try another search or clear the input to view the catalog again.</span>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
          {filteredPrograms.length > 0 ? (
            <div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3 block">
                Programs & Fellowships
              </span>
              <div className="flex flex-col gap-2">
                {filteredPrograms.slice(0, 3).map((program, i) => {
                  const Icon = typeIcons[program.type] || Rocket;
                  return (
                    <motion.div
                      key={program.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.05 }}
                      className="group flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all cursor-pointer"
                      onClick={(e) => {
                        // Prevent navigation so we can select it instead
                        e.preventDefault();
                        setSearchQuery(program.name);
                      }}
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                          <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {program.name}
                          </span>
                          <Badge variant="secondary" className={cn("text-[8px] px-1 py-0 h-4 uppercase border-0", program.status === "active" ? "bg-primary/10 text-primary" : "bg-chart-4/10 text-chart-4")}>
                            {program.status === "active" ? "Active" : "Upcoming"}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-muted-foreground line-clamp-1 mb-1.5">{program.description}</p>
                        <div className="flex items-center gap-1 text-[9px] text-muted-foreground uppercase tracking-widest">
                          <Calendar className="w-3 h-3" />
                          {program.timeline}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); window.open(program.url, '_blank'); }} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {filteredHackathons.length > 0 ? (
            <div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3 block">
                Relevant Hackathons
              </span>
              <div className="grid sm:grid-cols-2 gap-2">
                {filteredHackathons.slice(0, 4).map((hackathon, i) => (
                  <motion.div
                    key={hackathon.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.05 }}
                    className="group p-3 rounded-lg bg-secondary/50 border border-border/30 hover:border-primary/30 transition-all cursor-pointer"
                    onClick={() => setSearchQuery(hackathon.name)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate pr-2">
                        {hackathon.name}
                      </span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" onClick={(e) => { e.stopPropagation(); window.open(hackathon.url, '_blank'); }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground line-clamp-1 mb-2">
                      {hackathon.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <Badge variant="secondary" className="text-[9px] px-1 py-0 border-0 bg-primary/10 text-primary uppercase">
                        {hackathon.domain}
                      </Badge>
                    </div>
                    <div className="text-[9px] text-muted-foreground uppercase opacity-70">
                      {hackathon.date}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : null}

          {filteredPrograms.length === 0 && filteredHackathons.length === 0 && (
            <div className="text-center p-8 border border-dashed border-border/50 rounded-xl">
              <Search className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm font-bold text-foreground">No matches found</p>
              <p className="text-xs text-muted-foreground mt-1">Press Analyze to generate an AI review for this new query.</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
