"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Github, LogOut, Menu, Moon, Orbit, Shield, ShieldAlert, ShieldCheck, Sun, User, X } from "lucide-react";
import { useState, useRef, useEffect, Suspense } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "next-themes";
import { TokenSetupModal } from "./token-setup-modal";

const links = [
  { href: "/", label: "Home" },
  { href: "/analyze", label: "Analyze" },
  { href: "/compare", label: "Compare" },
  { href: "/opportunities", label: "Opportunities" },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { user, setAuthOpen, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [apiStatus, setApiStatus] = useState<{ status: string; limit: number; remaining?: number } | null>(null);
  const [setupOpen, setSetupOpen] = useState(false);

  const fetchStatus = () => {
    fetch("/api/github/status")
      .then(res => res.json())
      .then(setApiStatus)
      .catch(() => setApiStatus({ status: "error", limit: 60 }));
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);

    const handleOpenSetup = () => setSetupOpen(true);
    window.addEventListener("open-token-setup", handleOpenSetup);
    return () => window.removeEventListener("open-token-setup", handleOpenSetup);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="w-full flex items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group transition-opacity relative">
          <div className="relative w-12 h-12 flex-shrink-0 z-10">
            {/* Background intense glow burst on hover */}
            <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full scale-0 group-hover:scale-[1.8] transition-transform duration-700 ease-out pointer-events-none" />

            <svg viewBox="0 0 100 100" className="w-full h-full group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-[1.5s] ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              <defs>
                <linearGradient id="nav-g1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(var(--primary))" />
                  <stop offset="100%" stopColor="currentColor" />
                </linearGradient>
                <linearGradient id="nav-g2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="currentColor" />
                  <stop offset="100%" stopColor="oklch(var(--primary))" />
                </linearGradient>
                <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect width="100" height="100" rx="24" className="fill-secondary/80 stroke-border group-hover:stroke-primary/50 transition-colors duration-500" strokeWidth="2" />

              <g className="origin-center animate-[spin_8s_linear_infinite] group-hover:animate-none" filter="url(#neon-glow)">
                {/* Outer Hexagon */}
                <path d="M 50 15 L 80 32 L 80 68 L 50 85 L 20 68 L 20 32 Z" fill="none" stroke="url(#nav-g1)" strokeWidth="5" />
                {/* Inner Dashed Hexagon */}
                <path d="M 50 25 L 70 37 L 70 63 L 50 75 L 30 63 L 30 37 Z" fill="none" stroke="url(#nav-g2)" strokeWidth="3" strokeDasharray="8 4" className="animate-[spin_4s_linear_infinite_reverse] origin-center" />
                {/* 3D Cube Edges */}
                <path d="M 20 32 L 50 50 L 80 32" fill="none" stroke="url(#nav-g1)" strokeWidth="3" opacity="0.8" />
                <path d="M 50 50 L 50 85" fill="none" stroke="url(#nav-g1)" strokeWidth="3" opacity="0.8" />
              </g>

              {/* Central Core */}
              <circle cx="50" cy="50" r="10" fill="url(#nav-g1)" className="animate-pulse origin-center group-hover:scale-[1.8] group-hover:fill-accent transition-all duration-500" filter="url(#neon-glow)" />
              <circle cx="50" cy="50" r="4" className="fill-background origin-center group-hover:scale-[1.8] transition-transform duration-500" />
            </svg>
          </div>

          <div className="flex flex-col ml-6 pt-1 overflow-hidden relative z-10">
            <span className="text-[28px] leading-[0.8] font-black italic tracking-tighter uppercase relative drop-shadow-md">
              <span className="text-foreground transition-all duration-500">GIT</span>
              <span className="text-primary transition-all duration-500">ENTIAL</span>
            </span>
            <div className="w-full h-[5px] bg-primary mt-1.5 rounded-full relative overflow-hidden transition-all duration-500">
              {/* Glitch / Laser sweep effect on hover */}
              <div className="absolute top-0 bottom-0 left-[-100%] w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent skew-x-[-45deg] group-hover:animate-[scan-line_1.5s_ease-in-out_infinite]" />
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-black uppercase tracking-widest transition-all italic",
                  isActive
                    ? "text-primary extreme-glow scale-110"
                    : "text-muted-foreground hover:text-foreground hover:scale-105"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-glow-active"
                    className="absolute -bottom-1 left-4 right-4 h-0.5 bg-primary shadow-[0_0_15px_oklch(var(--primary)/0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {mounted && apiStatus && (
            <button
              onClick={() => setSetupOpen(true)}
              className={cn(
                "hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider transition-all hover:scale-105 active:scale-95",
                apiStatus.status === "authenticated"
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-destructive/10 border-destructive/30 text-destructive shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse"
              )}
            >
              {apiStatus.status === "authenticated" ? (
                <ShieldCheck className="w-3 h-3" />
              ) : (
                <ShieldAlert className="w-3 h-3 animate-bounce" />
              )}
              {apiStatus.status === "authenticated" ? "Infinity Active" : "Fix Rate Limit"}
            </button>
          )}

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-border bg-secondary/50 hover:bg-secondary transition-all hover:scale-110 active:scale-95"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-accent" />
              ) : (
                <Moon className="w-4 h-4 text-primary" />
              )}
            </button>
          )}

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 border border-border transition-colors"
              >
                <img
                  src={user.avatar_url}
                  alt={user.username}
                  className="w-6 h-6 rounded-full border border-primary/30"
                  crossOrigin="anonymous"
                />
                <span className="text-sm font-medium text-foreground max-w-[120px] truncate">
                  {user.username}
                </span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-card border border-border shadow-xl overflow-hidden">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar_url}
                        alt={user.username}
                        className="w-10 h-10 rounded-full border border-primary/30"
                        crossOrigin="anonymous"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {user.name || user.username}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{user.public_repos} repos</span>
                      <span>{user.followers} followers</span>
                      <span>{user.following} following</span>
                    </div>
                  </div>
                  <div className="p-2">
                    <a
                      href={user.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors w-full"
                    >
                      <Github className="w-4 h-4 text-muted-foreground" />
                      View GitHub Profile
                    </a>
                    <Link
                      href={`/analyze?user=${user.username}`}
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors w-full"
                    >
                      <User className="w-4 h-4 text-muted-foreground" />
                      My Analysis
                    </Link>
                    <button
                      onClick={() => {
                        signOut();
                        setAccountOpen(false);
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors glow-box"
            >
              <User className="w-4 h-4" />
              Sign In
            </button>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-border/50">
              {user ? (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3 px-4 py-2">
                    <img
                      src={user.avatar_url}
                      alt={user.username}
                      className="w-8 h-8 rounded-full border border-primary/30"
                      crossOrigin="anonymous"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{user.name || user.username}</p>
                      <p className="text-xs text-muted-foreground">@{user.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 text-left transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAuthOpen(true);
                    setMobileOpen(false);
                  }}
                  className="w-full px-4 py-3 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      <TokenSetupModal
        isOpen={setupOpen}
        onClose={() => setSetupOpen(false)}
        onSuccess={() => {
          setSetupOpen(false);
          fetchStatus();
          window.location.reload(); // Hard reload to pick up process.env change
        }}
      />
    </nav>
  );
}
