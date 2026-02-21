"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export function LoadingSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center glow-box">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="text-center"
      >
        <h3 className="text-lg font-semibold text-foreground">Analyzing Profile</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Fetching repositories, contributions, and activity data...
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="flex gap-1"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            className="w-2 h-2 rounded-full bg-primary"
          />
        ))}
      </motion.div>
    </div>
  );
}

export function ErrorDisplay({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
        <span className="text-2xl text-destructive font-bold">!</span>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground">Analysis Failed</h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-md">
          {message || "Could not fetch GitHub data. The user may not exist or the API rate limit may have been exceeded."}
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
