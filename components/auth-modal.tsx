"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Loader2, Orbit, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";

export function AuthModal() {
  const { isAuthOpen, setAuthOpen, signIn, isLoading, error } = useAuth();
  const [username, setUsername] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed) {
      signIn(trimmed);
    }
  }

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
        >
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => setAuthOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-md rounded-2xl bg-card border border-border p-8"
          >
            <button
              onClick={() => setAuthOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center gap-4 mb-8">
              <div className="relative w-16 h-16 flex-shrink-0 z-10 group">
                <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full scale-0 group-hover:scale-[1.8] transition-transform duration-700 ease-out pointer-events-none" />
                <svg viewBox="0 0 100 100" className="w-full h-full group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-[1.5s] ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                  <defs>
                    <linearGradient id="auth-g1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(var(--primary))" />
                      <stop offset="100%" stopColor="currentColor" />
                    </linearGradient>
                    <linearGradient id="auth-g2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="currentColor" />
                      <stop offset="100%" stopColor="oklch(var(--primary))" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="100" rx="24" className="fill-secondary/80 stroke-border group-hover:stroke-primary/50 transition-colors duration-500" strokeWidth="2" />
                  <g className="origin-center animate-[spin_8s_linear_infinite] group-hover:animate-none">
                    <path d="M 50 15 L 80 32 L 80 68 L 50 85 L 20 68 L 20 32 Z" fill="none" stroke="url(#auth-g1)" strokeWidth="5" />
                    <path d="M 50 25 L 70 37 L 70 63 L 50 75 L 30 63 L 30 37 Z" fill="none" stroke="url(#auth-g2)" strokeWidth="3" strokeDasharray="8 4" className="animate-[spin_4s_linear_infinite_reverse] origin-center" />
                    <path d="M 20 32 L 50 50 L 80 32" fill="none" stroke="url(#auth-g1)" strokeWidth="3" opacity="0.8" />
                    <path d="M 50 50 L 50 85" fill="none" stroke="url(#auth-g1)" strokeWidth="3" opacity="0.8" />
                  </g>
                  <circle cx="50" cy="50" r="10" fill="url(#auth-g1)" className="animate-pulse origin-center group-hover:scale-[1.8] group-hover:fill-accent transition-all duration-500" />
                  <circle cx="50" cy="50" r="4" className="fill-background origin-center group-hover:scale-[1.8] transition-transform duration-500" />
                </svg>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold text-foreground">
                  Sign in to <span className="text-primary uppercase italic underline decoration-accent decoration-2 underline-offset-4">Git<span className="text-accent">X</span></span>
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Link your GitHub account to unlock full analytics
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="github-username" className="block text-sm font-medium text-foreground mb-2">
                  GitHub Username
                </label>
                <div className="relative">
                  <Github className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="github-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. torvalds"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
                    autoFocus
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={isLoading || !username.trim()}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold glow-box disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Github className="w-4 h-4 mr-2" />
                    Connect GitHub Account
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                We only access your public GitHub data. No tokens or passwords are stored.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
