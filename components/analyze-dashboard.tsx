"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { Search, ArrowRight } from "lucide-react";
import { useGitHubData } from "@/hooks/use-github-data";
import { ProfileHeader } from "@/components/dashboard/profile-header";
import { LanguageChart } from "@/components/dashboard/language-chart";
import { ActivityHeatmap } from "@/components/dashboard/activity-heatmap";
import { ContributionChart } from "@/components/dashboard/contribution-chart";
import { TopRepos } from "@/components/dashboard/top-repos";
import { InsightsPanel } from "@/components/dashboard/insights-panel";
import { RecommendationsPanel } from "@/components/dashboard/recommendations-panel";
import { OpportunitiesPanel } from "@/components/dashboard/opportunities-panel";
import { EventTypesChart } from "@/components/dashboard/event-types-chart";
import { LoadingSkeleton, ErrorDisplay } from "@/components/dashboard/loading-skeleton";
import { Button } from "@/components/ui/button";

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const userParam = searchParams.get("user");
  const [username, setUsername] = useState(userParam || "");
  const { data, error, isLoading, mutate } = useGitHubData(userParam);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed) {
      router.push(`/analyze?user=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <div className="w-full px-4 lg:px-8 py-8">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto mb-8"
      >
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
          />
        </div>
        <Button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold whitespace-nowrap"
        >
          Analyze
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </form>

      {!userParam && !isLoading && !data && (
        <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Search className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Enter a GitHub Username</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Type a GitHub username above and click Analyze to see a complete
            profile breakdown with insights and recommendations.
          </p>
        </div>
      )}

      {isLoading && <LoadingSkeleton />}

      {error && (
        <ErrorDisplay
          message={error.message || "Could not analyze this profile. Please check the username and try again."}
          onRetry={() => mutate()}
        />
      )}

      {data && !isLoading && !error && (
        <div className="flex flex-col gap-6">
          <ProfileHeader data={data} />

          <div className="grid lg:grid-cols-2 gap-6">
            <LanguageChart data={data} />
            <EventTypesChart data={data} />
          </div>

          <ActivityHeatmap data={data} />
          <ContributionChart data={data} />
          <TopRepos data={data} />

          <div className="grid lg:grid-cols-2 gap-6">
            <InsightsPanel data={data} />
            <RecommendationsPanel data={data} />
          </div>

          <OpportunitiesPanel data={data} />
        </div>
      )}
    </div>
  );
}

export function AnalyzeDashboard() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
