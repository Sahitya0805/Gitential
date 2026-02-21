"use client";

import { Orbit } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8 px-4">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-6 h-6 rounded-md bg-primary/10 border border-primary/30">
            <Orbit className="w-3 h-3 text-accent" />
          </div>
          <span className="text-sm font-black tracking-tighter text-foreground uppercase italic">
            GIT<span className="text-accent">ENTIAL</span>
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Built for the open-source community. Not affiliated with GitHub.
        </p>
      </div>
    </footer>
  );
}
