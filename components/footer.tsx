"use client";

import { Orbit } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8 px-4">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 group transition-opacity relative">
          <div className="relative w-7 h-7 flex-shrink-0 z-10">
            <svg viewBox="0 0 100 100" className="w-full h-full group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-[1.5s] ease-[cubic-bezier(0.34,1.56,0.64,1)]">
              <defs>
                <linearGradient id="footer-g1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(var(--primary))" />
                  <stop offset="100%" stopColor="currentColor" />
                </linearGradient>
                <linearGradient id="footer-g2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="currentColor" />
                  <stop offset="100%" stopColor="oklch(var(--primary))" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" rx="24" className="fill-secondary/80 stroke-border" strokeWidth="2" />
              <g className="origin-center animate-[spin_8s_linear_infinite] group-hover:animate-none">
                <path d="M 50 15 L 80 32 L 80 68 L 50 85 L 20 68 L 20 32 Z" fill="none" stroke="url(#footer-g1)" strokeWidth="5" />
                <path d="M 50 25 L 70 37 L 70 63 L 50 75 L 30 63 L 30 37 Z" fill="none" stroke="url(#footer-g2)" strokeWidth="3" strokeDasharray="8 4" className="animate-[spin_4s_linear_infinite_reverse] origin-center" />
                <path d="M 20 32 L 50 50 L 80 32" fill="none" stroke="url(#footer-g1)" strokeWidth="3" opacity="0.8" />
                <path d="M 50 50 L 50 85" fill="none" stroke="url(#footer-g1)" strokeWidth="3" opacity="0.8" />
              </g>
              <circle cx="50" cy="50" r="10" fill="url(#footer-g1)" className="animate-pulse origin-center group-hover:scale-[1.8] group-hover:fill-accent transition-all duration-500" />
              <circle cx="50" cy="50" r="4" className="fill-background origin-center group-hover:scale-[1.8] transition-transform duration-500" />
            </svg>
          </div>
          <span className="text-sm font-black tracking-tighter text-foreground uppercase italic transition-all duration-500">
            GIT<span className="text-primary transition-all duration-500">ENTIAL</span>
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Built for the open-source community. Not affiliated with GitHub.
        </p>
      </div>
    </footer>
  );
}
