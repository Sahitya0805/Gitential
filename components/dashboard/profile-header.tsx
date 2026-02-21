"use client";

import { motion } from "framer-motion";
import { Calendar, ExternalLink, GitFork, MapPin, Star, Users } from "lucide-react";
import { ScoreRing } from "./score-ring";
import type { GitHubProfile } from "@/hooks/use-github-data";

export function ProfileHeader({ data }: { data: GitHubProfile }) {
  const { user, stats } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl bg-card/50 border border-border/50 p-6 lg:p-8"
    >
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
          <img
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            width={80}
            height={80}
            className="w-20 h-20 rounded-xl border-2 border-primary/20"
            crossOrigin="anonymous"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-bold text-foreground truncate">
                {user.name || user.login}
              </h1>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
              >
                @{user.login}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            {user.bio && (
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {user.bio}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              {user.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {user.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Joined {new Date(user.created_at).getFullYear()}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {stats.totalFollowers} followers
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                { icon: Star, label: "Stars", value: stats.totalStars },
                { icon: GitFork, label: "Forks", value: stats.totalForks },
                { icon: Users, label: "Repos", value: stats.totalRepos },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground"
                >
                  <stat.icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-medium">{stat.value}</span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 lg:gap-6 overflow-x-auto pb-2 lg:pb-0">
          <ScoreRing score={stats.overallScore} label="Overall" size={100} />
          <div className="flex flex-col gap-3">
            <ScoreRing score={stats.consistencyScore} label="Consistency" size={64} strokeWidth={5} />
            <ScoreRing score={stats.impactScore} label="Impact" size={64} strokeWidth={5} />
          </div>
          <div className="flex flex-col gap-3">
            <ScoreRing score={stats.diversityScore} label="Diversity" size={64} strokeWidth={5} />
            <ScoreRing score={stats.collaborationScore} label="Collab" size={64} strokeWidth={5} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
