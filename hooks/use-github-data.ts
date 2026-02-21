import useSWR from "swr";



export interface GitHubProfile {
  user: {
    login: string;
    name: string | null;
    avatar_url: string;
    bio: string | null;
    company: string | null;
    location: string | null;
    blog: string | null;
    twitter_username: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
    html_url: string;
  };
  stats: {
    totalRepos: number;
    totalStars: number;
    totalForks: number;
    totalFollowers: number;
    accountAge: number;
    overallScore: number;
    consistencyScore: number;
    diversityScore: number;
    impactScore: number;
    collaborationScore: number;
  };
  languages: {
    name: string;
    count: number;
    stars: number;
    percentage: number;
  }[];
  activity: {
    byDay: { day: string; count: number }[];
    byHour: { hour: number; count: number }[];
    heatmap: { hour: number; day: string; count: number }[];
    monthly: { month: string; count: number }[];
    totalEvents: number;
    eventTypes: Record<string, number>;
  };
  topRepos: {
    name: string;
    description: string | null;
    url: string;
    language: string | null;
    stars: number;
    forks: number;
    issues: number;
    topics: string[];
    updatedAt: string;
  }[];
  insights: {
    category: string;
    title: string;
    description: string;
    priority: "high" | "medium" | "low";
  }[];
  recommendations: {
    projects: {
      name: string;
      reason: string;
      url: string;
      difficulty: string;
    }[];
    topics: string[];
  };
  opportunities: {
    programs: {
      name: string;
      description: string;
      timeline: string;
      url: string;
      status: string;
      type: string;
      match: number;
    }[];
    hackathons: {
      name: string;
      description: string;
      date: string;
      location: string;
      domain: string;
      difficulty: string;
      url: string;
    }[];
  };
}

const CACHE_KEY_PREFIX = "github_profile_v2_";
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export function useGitHubData(username: string | null) {
  const cacheKey = username ? `${CACHE_KEY_PREFIX}${username.toLowerCase()}` : null;

  const { data, error, isLoading, mutate } = useSWR<GitHubProfile>(
    username ? `/api/github/${encodeURIComponent(username)}` : null,
    async (url) => {
      // Check localStorage first
      if (typeof window !== "undefined" && cacheKey) {
        try {
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            const { data, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_TTL) {
              return data;
            }
          }
        } catch (e) {
          console.error("Cache read failed", e);
        }
      }

      // Fetch fresh data
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 403) throw new Error("GitHub API rate limit exceeded");
        throw new Error("Failed to fetch profile");
      }
      const freshData = await res.json();

      // Save to localStorage
      if (typeof window !== "undefined" && cacheKey) {
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ data: freshData, timestamp: Date.now() })
          );
        } catch (e) {
          console.error("Cache write failed", e);
        }
      }

      return freshData;
    },
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
      fallbackData: typeof window !== "undefined" && cacheKey ? (() => {
        try {
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            const { data, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_TTL) return data;
          }
        } catch { }
        return undefined;
      })() : undefined,
    }
  );

  return {
    data,
    error,
    isLoading,
    mutate,
  };
}
