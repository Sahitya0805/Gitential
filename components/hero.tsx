"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, GitCompare, GitFork, Radar, Search, Sparkles, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

export function Hero() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const { user } = useAuth();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed) {
      router.push(`/analyze?user=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 pt-20">
      <div className="w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 glow-box-yellow">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Developer Analytics
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter leading-none text-balance italic uppercase"
        >
          Go <span className="text-primary glow-text">Beyond</span>
          <br />
          The <span className="text-accent glow-text-yellow">Code</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty font-medium"
        >
          The next-generation developer analytics platform. Compare your impact,
          uncover your technical DNA, and discover your next big move in open-source.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "backOut" }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => router.push("/compare")}
            className="px-8 py-6 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg glow-box transition-all hover:scale-105 active:scale-95"
          >
            Start Comparing
            <GitCompare className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push("/analyze")}
            className="px-8 py-6 rounded-2xl border-border/50 text-foreground hover:bg-secondary/50 font-bold text-lg transition-all hover:scale-105 active:scale-95"
          >
            Analyze Profile
            <BarChart3 className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push("/opportunities")}
            className="px-8 py-6 rounded-2xl border-accent/30 text-accent hover:bg-accent/10 font-bold text-lg glow-box-yellow transition-all hover:scale-105 active:scale-95"
          >
            Explore Opportunities
            <Trophy className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: BarChart3, label: "Real-time Metrics", color: "text-primary" },
            { icon: GitFork, label: "Network Graph", color: "text-accent" },
            { icon: Sparkles, label: "AI Insights", color: "text-primary" },
            { icon: Radar, label: "Skill Clusters", color: "text-accent" },
          ].map((feature, i) => (
            <motion.div
              key={feature.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center gap-4 p-6 rounded-3xl engraved-box transition-all backdrop-blur-sm"
            >
              <div className={`flex items-center justify-center w-12 h-12 rounded-2xl bg-secondary/50 border border-border ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-foreground">{feature.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 opacity-20 hidden lg:block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <GitFork className="w-64 h-64 text-primary" />
          </motion.div>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 -z-10 opacity-20 hidden lg:block">
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <Radar className="w-64 h-64 text-accent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
