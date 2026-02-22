import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = 'force-dynamic';

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  html_url: string;
}

interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  topics: string[];
  size: number;
  default_branch: string;
}

interface GitHubEvent {
  type: string;
  created_at: string;
  repo: { name: string };
  payload: Record<string, unknown>;
}

// Persistent file-based cache for server-side persistence
const CACHE_FILE = path.join(process.cwd(), ".github-cache.json");
const SERVER_CACHE_TTL = 3600 * 1000 * 24; // 24 hours for persistent cache

function readCache(): Map<string, { data: any, timestamp: number }> {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const content = fs.readFileSync(CACHE_FILE, "utf-8");
      return new Map(Object.entries(JSON.parse(content)));
    }
  } catch (e) {
    console.error("Cache read error", e);
  }
  return new Map();
}

function writeCache(cache: Map<string, { data: any, timestamp: number }>) {
  try {
    const obj = Object.fromEntries(cache.entries());
    fs.writeFileSync(CACHE_FILE, JSON.stringify(obj), "utf-8");
  } catch (e) {
    console.error("Cache write error", e);
  }
}

async function fetchGitHub(url: string) {
  const cacheMap = readCache();
  const cached = cacheMap.get(url);

  if (cached && (Date.now() - cached.timestamp < SERVER_CACHE_TTL)) {
    return cached.data;
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "Gitential-App",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }

  try {
    const res = await fetch(url, { headers, next: { revalidate: 3600 } });
    if (!res.ok) {
      if (res.status === 404) return null;
      if (res.status === 403) {
        if (cached) return cached.data;
        throw new Error("GitHub API rate limit exceeded");
      }
      throw new Error(`GitHub API error: ${res.status}`);
    }

    const data = await res.json();
    cacheMap.set(url, { data, timestamp: Date.now() });
    writeCache(cacheMap);
    return data;
  } catch (err) {
    if (cached) return cached.data;
    throw err;
  }
}

function analyzeLanguages(repos: GitHubRepo[]) {
  const langMap: Record<string, { count: number; stars: number; bytes: number }> = {};
  for (const repo of repos) {
    if (repo.language && !repo.fork) {
      if (!langMap[repo.language]) {
        langMap[repo.language] = { count: 0, stars: 0, bytes: 0 };
      }
      langMap[repo.language].count++;
      langMap[repo.language].stars += repo.stargazers_count;
      langMap[repo.language].bytes += repo.size;
    }
  }
  const total = Object.values(langMap).reduce((s, l) => s + l.bytes, 0);
  return Object.entries(langMap)
    .map(([name, data]) => ({
      name,
      count: data.count,
      stars: data.stars,
      percentage: total > 0 ? Math.round((data.bytes / total) * 100) : 0,
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

function analyzeActivity(events: GitHubEvent[]) {
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayCount: Record<string, number> = {};
  const hourCount: Record<number, number> = {};
  const monthlyActivity: Record<string, number> = {};

  for (const event of events) {
    const date = new Date(event.created_at);
    const day = weekdays[date.getUTCDay()];
    const hour = date.getUTCHours();
    const monthKey = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;

    dayCount[day] = (dayCount[day] || 0) + 1;
    hourCount[hour] = (hourCount[hour] || 0) + 1;
    monthlyActivity[monthKey] = (monthlyActivity[monthKey] || 0) + 1;
  }

  const heatmapData = [];
  for (let h = 0; h < 24; h++) {
    for (const d of weekdays) {
      const count = events.filter((e) => {
        const date = new Date(e.created_at);
        return date.getUTCHours() === h && weekdays[date.getUTCDay()] === d;
      }).length;
      heatmapData.push({ hour: h, day: d, count });
    }
  }

  return {
    byDay: weekdays.map((d) => ({ day: d, count: dayCount[d] || 0 })),
    byHour: Array.from({ length: 24 }, (_, i) => ({ hour: i, count: hourCount[i] || 0 })),
    heatmap: heatmapData,
    monthly: Object.entries(monthlyActivity)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month)),
    totalEvents: events.length,
    eventTypes: events.reduce(
      (acc, e) => {
        acc[e.type] = (acc[e.type] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    ),
  };
}

function generateInsights(
  user: GitHubUser,
  repos: GitHubRepo[],
  languages: ReturnType<typeof analyzeLanguages>,
  activity: ReturnType<typeof analyzeActivity>
) {
  const insights: { category: string; title: string; description: string; priority: "high" | "medium" | "low" }[] = [];
  const ownRepos = repos.filter((r) => !r.fork);
  const totalStars = ownRepos.reduce((s, r) => s + r.stargazers_count, 0);
  const reposWithDesc = ownRepos.filter((r) => r.description);
  const reposWithTopics = ownRepos.filter((r) => r.topics && r.topics.length > 0);

  // Positive / Personalized Insights
  if (totalStars > 0) {
    insights.push({
      category: "Impact",
      title: "Community Recognition",
      description: `${user.login}'s public repositories have gathered ${totalStars} star${totalStars > 1 ? 's' : ''}, showing clear value to the open-source community.`,
      priority: "high",
    });
  }

  if (user.followers > 0) {
    insights.push({
      category: "Influence",
      title: "Growing Audience",
      description: `With ${user.followers} follower${user.followers > 1 ? 's' : ''}, ${user.login} is building a network of developers interested in their work.`,
      priority: "medium",
    });
  }

  if (languages.length > 0) {
    const topLangs = languages.slice(0, 3).map((l) => l.name);
    insights.push({
      category: "Expertise",
      title: topLangs.length >= 3 ? "Versatile Polyglot" : "Focused Specialist",
      description: `Primary technical stack includes ${topLangs.join(", ")}. Strong specialization in these ecosystems drives project quality.`,
      priority: "high",
    });
  }

  if (activity.totalEvents > 20) {
    insights.push({
      category: "Momentum",
      title: "Highly Active Contributor",
      description: `Registered ${activity.totalEvents} events recently, indicating a strong, consistent rhythm of shipping code.`,
      priority: "high",
    });
  }

  if (ownRepos.length >= 5) {
    insights.push({
      category: "Portfolio",
      title: "Prolific Creator",
      description: `Maintains ${ownRepos.length} original public repositories, demonstrating a strong drive to build and share projects.`,
      priority: "medium",
    });
  }

  // Constructive Feedback (Only added if we don't have enough positive insights, or mixed in at lower priority)
  if (!user.bio) {
    insights.push({
      category: "Profile",
      title: "Profile Optimization Available",
      description: `Adding a bio would help visitors immediately understand ${user.login}'s expertise and current focus.`,
      priority: "low",
    });
  }

  if (reposWithDesc.length < ownRepos.length * 0.5 && ownRepos.length > 0) {
    insights.push({
      category: "Repository Quality",
      title: "Documentation Opportunity",
      description: `Only ${reposWithDesc.length} of ${ownRepos.length} repositories have descriptions. Adding these improves discoverability.`,
      priority: "low",
    });
  }

  const pushEvents = activity.eventTypes["PushEvent"] || 0;
  const prEvents = (activity.eventTypes["PullRequestEvent"] || 0) + (activity.eventTypes["PullRequestReviewEvent"] || 0);

  if (prEvents > 0) {
    insights.push({
      category: "Collaboration",
      title: "Active Team Player",
      description: `Engaged in peer review and pull requests, showing strong collaboration skills in distributed teams.`,
      priority: "high",
    });
  } else if (pushEvents > 10) {
    insights.push({
      category: "Workflow",
      title: "Independent Contributor",
      description: `High volume of direct pushes. Exploring pull request workflows could enhance open-source collaboration.`,
      priority: "low",
    });
  }

  // Sort insights: prioritize high, then medium, then low to ensure the most impactful (usually positive/personalized) ones appear top 3
  return insights.sort((a, b) => {
    const pVal = { high: 3, medium: 2, low: 1 };
    return pVal[b.priority] - pVal[a.priority];
  });
}

function generateRecommendations(languages: ReturnType<typeof analyzeLanguages>, repos: GitHubRepo[]) {
  const topLangs = languages.slice(0, 3).map((l) => l.name);
  const allTopics = repos.flatMap((r) => r.topics || []);
  const topicSet = [...new Set(allTopics)];

  const projectRecommendations: { name: string; reason: string; url: string; difficulty: string }[] = [];

  const projectMap: Record<string, { name: string; reason: string; url: string; difficulty: string }[]> = {
    JavaScript: [
      { name: "freeCodeCamp", reason: "Massive learning platform always welcoming contributors", url: "https://github.com/freeCodeCamp/freeCodeCamp", difficulty: "Beginner" },
      { name: "Next.js", reason: "Modern React framework with many good first issues", url: "https://github.com/vercel/next.js", difficulty: "Intermediate" },
    ],
    TypeScript: [
      { name: "Supabase", reason: "Open source Firebase alternative with great community", url: "https://github.com/supabase/supabase", difficulty: "Intermediate" },
      { name: "Deno", reason: "Modern JavaScript runtime welcoming new contributors", url: "https://github.com/denoland/deno", difficulty: "Advanced" },
    ],
    Python: [
      { name: "FastAPI", reason: "Modern web framework with excellent contributor experience", url: "https://github.com/tiangolo/fastapi", difficulty: "Intermediate" },
      { name: "Scikit-learn", reason: "ML library with well-labeled beginner issues", url: "https://github.com/scikit-learn/scikit-learn", difficulty: "Intermediate" },
    ],
    Rust: [
      { name: "Rust Clippy", reason: "Lint tool with many accessible issues for newcomers", url: "https://github.com/rust-lang/rust-clippy", difficulty: "Intermediate" },
    ],
    Go: [
      { name: "Hugo", reason: "Popular static site generator with active community", url: "https://github.com/gohugoio/hugo", difficulty: "Intermediate" },
    ],
    Java: [
      { name: "Spring Boot", reason: "Enterprise framework with many contribution areas", url: "https://github.com/spring-projects/spring-boot", difficulty: "Intermediate" },
    ],
    HTML: [
      { name: "Web Starter Kit", reason: "Boilerplate & Tooling for Multi-Device Web Development", url: "https://github.com/google/web-starter-kit", difficulty: "Beginner" },
      { name: "HTML5 Boilerplate", reason: "A professional front-end template for building fast web apps", url: "https://github.com/h5bp/html5-boilerplate", difficulty: "Intermediate" }
    ],
    CSS: [
      { name: "Tailwind CSS", reason: "A utility-first CSS framework for rapid UI development", url: "https://github.com/tailwindlabs/tailwindcss", difficulty: "Intermediate" },
      { name: "Animate.css", reason: "A cross-browser library of CSS animations", url: "https://github.com/animate-css/animate.css", difficulty: "Beginner" }
    ],
    "C++": [
      { name: "Electron", reason: "Build cross-platform desktop apps with web technologies", url: "https://github.com/electron/electron", difficulty: "Advanced" },
      { name: "Godot Engine", reason: "Multi-platform 2D and 3D game engine", url: "https://github.com/godotengine/godot", difficulty: "Advanced" }
    ],
    C: [
      { name: "Linux", reason: "The Linux kernel is always looking for new contributors", url: "https://github.com/torvalds/linux", difficulty: "Advanced" },
      { name: "Redis", reason: "In-memory database that is widely used", url: "https://github.com/redis/redis", difficulty: "Advanced" }
    ]
  };

  for (const lang of topLangs) {
    if (projectMap[lang]) {
      projectRecommendations.push(...projectMap[lang].slice(0, 1));
    }
  }

  // Add recommendations based on repos
  if (repos.length > 10) {
    projectRecommendations.push({ name: "Kubernetes", reason: "Based on your active coding profile, this large-scale orchestrator is a good challenge", url: "https://github.com/kubernetes/kubernetes", difficulty: "Advanced" });
  } else {
    projectRecommendations.push({ name: "First Contributions", reason: "Perfect starting point based on your current project volume", url: "https://github.com/firstcontributions/first-contributions", difficulty: "Beginner" });
  }

  if (projectRecommendations.length === 0) {
    projectRecommendations.push(
      { name: "First Contributions", reason: "Perfect starting point for your first open source PR", url: "https://github.com/firstcontributions/first-contributions", difficulty: "Beginner" },
      { name: "Good First Issues", reason: "Curated list of easy issues across many projects", url: "https://goodfirstissues.com", difficulty: "Beginner" }
    );
  }

  return { projects: projectRecommendations.slice(0, 4), topics: topicSet.slice(0, 10) };
}

function getOpportunities(
  languages: ReturnType<typeof analyzeLanguages>,
  activity: ReturnType<typeof analyzeActivity>,
  repos: GitHubRepo[]
) {
  const topLangs = languages.slice(0, 3).map((l) => l.name.toLowerCase());
  const now = new Date();
  const currentMonth = now.getMonth();

  // Calculate user activity score modifiers
  const hasHighActivity = activity.totalEvents > 50;
  const hasMediumActivity = activity.totalEvents > 20;
  const hasManyRepos = repos.length > 20;

  // Base calculation helper
  const calculateMatch = (baseScore: number, requiredLangs: string[], boosts: { activity?: number, repos?: number } = {}) => {
    let score = baseScore;

    // Language boost
    if (requiredLangs.length > 0) {
      const matchCount = topLangs.filter(l => requiredLangs.includes(l)).length;
      if (matchCount > 0) score += (matchCount * 10);
      else score -= 15; // Penalty for no tech stack match
    }

    // Activity boosts
    if (boosts.activity && hasHighActivity) score += boosts.activity;
    else if (boosts.activity && hasMediumActivity) score += (boosts.activity / 2);

    // Repo boosts
    if (boosts.repos && hasManyRepos) score += boosts.repos;

    return Math.min(Math.max(score, 10), 98); // Cap between 10% and 98%
  };

  const allPrograms = [
    {
      name: "Google Summer of Code",
      description: "Work on open source projects with mentorship from experienced developers",
      timeline: "Applications: March-April, Coding: May-August",
      url: "https://summerofcode.withgoogle.com",
      status: currentMonth >= 1 && currentMonth <= 7 ? "active" : "upcoming",
      type: "mentorship" as const,
      match: calculateMatch(60, [], { activity: 20, repos: 10 }), // Likes high activity generalists
    },
    {
      name: "Hacktoberfest",
      description: "Month-long celebration of open source with rewards for contributions",
      timeline: "October 1-31",
      url: "https://hacktoberfest.com",
      status: currentMonth === 9 ? "active" : "upcoming",
      type: "program" as const,
      match: calculateMatch(hasHighActivity ? 80 : 50, [], { activity: 15 }),
    },
    {
      name: "MLH Fellowship",
      description: "12-week internship alternative focused on open source contributions",
      timeline: "Multiple cohorts throughout the year",
      url: "https://fellowship.mlh.io",
      status: "active" as const,
      type: "fellowship" as const,
      match: calculateMatch(50, ["python", "javascript", "typescript", "java", "ruby", "go"], { activity: 15, repos: 10 }),
    },
    {
      name: "Outreachy",
      description: "Internships for underrepresented groups in open source",
      timeline: "May-August and December-March cohorts",
      url: "https://www.outreachy.org",
      status: currentMonth >= 0 && currentMonth <= 2 ? "active" : "upcoming",
      type: "internship" as const,
      match: calculateMatch(65, ["python", "javascript", "rust", "go"]),
    },
    {
      name: "Linux Foundation Mentorship",
      description: "Mentorship programs across multiple Linux Foundation projects",
      timeline: "Rolling applications throughout the year",
      url: "https://mentorship.lfx.linuxfoundation.org",
      status: "active" as const,
      type: "mentorship" as const,
      match: calculateMatch(45, ["c", "c++", "go", "rust"], { repos: 20 }),
    },
    {
      name: "Season of KDE",
      description: "Contribute to KDE projects with mentoring support",
      timeline: "January-April",
      url: "https://season.kde.org",
      status: currentMonth >= 0 && currentMonth <= 3 ? "active" : "upcoming",
      type: "program" as const,
      match: calculateMatch(55, ["c++", "javascript", "python", "qt"]),
    },
    {
      name: "Web3 Foundation Grants",
      description: "Funding for software development and research in Web3",
      timeline: "Rolling applications",
      url: "https://grants.web3.foundation",
      status: "active" as const,
      type: "program" as const,
      match: calculateMatch(30, ["rust", "go", "c++", "solidity", "typescript"], { repos: 15 }),
    }
  ];

  const allHackathons = [
    {
      name: "ETHGlobal Hackathon",
      description: "Build decentralized applications and win prizes",
      date: "Quarterly events",
      location: "Online + Major Cities",
      domain: "Web3/Blockchain",
      difficulty: "Intermediate",
      url: "https://ethglobal.com",
      match: calculateMatch(40, ["typescript", "solidity", "rust", "go", "javascript"]),
    },
    {
      name: "MLH Global Hack Week",
      description: "Week-long hackathon with daily challenges and workshops",
      date: "Multiple times per year",
      location: "Online",
      domain: "General",
      difficulty: "Beginner",
      url: "https://ghw.mlh.io",
      match: calculateMatch(75, []), // Highly accessible
    },
    {
      name: "NASA Space Apps Challenge",
      description: "Solve challenges using NASA open data",
      date: "October 2026",
      location: "Global (Online + In-Person)",
      domain: "Science/Data",
      difficulty: "Intermediate",
      url: "https://www.spaceappschallenge.org",
      match: calculateMatch(50, ["python", "jupyter notebook", "r", "c++"]),
    },
    {
      name: "HackMIT",
      description: "One of the premier collegiate hackathons",
      date: "September 2026",
      location: "Cambridge, MA + Online",
      domain: "General",
      difficulty: "Intermediate",
      url: "https://hackmit.org",
      match: calculateMatch(60, ["python", "javascript", "typescript", "java", "c++"], { activity: 10 }),
    },
    {
      name: "PennApps",
      description: "Oldest collegiate hackathon with diverse tracks",
      date: "Fall 2026",
      location: "Philadelphia, PA + Online",
      domain: "General",
      difficulty: "Beginner",
      url: "https://pennapps.com",
      match: calculateMatch(65, []),
    },
    {
      name: "AI/ML Buildathon",
      description: "Build innovative AI and machine learning applications",
      date: "Ongoing quarterly",
      location: "Online",
      domain: "AI/ML",
      difficulty: "Advanced",
      url: "https://devpost.com",
      match: calculateMatch(35, ["python", "jupyter notebook", "c++", "r"], { repos: 15 }),
    },
  ];

  // Sort by match percentage and take top results
  const programs = allPrograms.sort((a, b) => b.match - a.match).slice(0, 4);
  const hackathons = allHackathons.sort((a, b) => (b.match || 0) - (a.match || 0)).slice(0, 4);

  return { programs, hackathons };
}

// --- MOCK DATA FOR DEMO MODE ---
const demoMocks: Record<string, any> = {
  torvalds: {
    user: { login: "torvalds", name: "Linus Torvalds", avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4", bio: "The mind behind Linux and Git.", public_repos: 6, followers: 215000, following: 0, html_url: "https://github.com/torvalds" },
    stats: { totalRepos: 6, totalStars: 285400, totalForks: 54200, totalFollowers: 215000, accountAge: 15, overallScore: 99, consistencyScore: 95, diversityScore: 88, impactScore: 100, collaborationScore: 92 }
  },
  gaearon: {
    user: { login: "gaearon", name: "Dan Abramov", avatar_url: "https://avatars.githubusercontent.com/u/810438?v=4", bio: "Co-author of Redux and Create React App.", public_repos: 260, followers: 85000, following: 12, html_url: "https://github.com/gaearon" },
    stats: { totalRepos: 260, totalStars: 195000, totalForks: 25000, totalFollowers: 85000, accountAge: 12, overallScore: 98, consistencyScore: 92, diversityScore: 95, impactScore: 99, collaborationScore: 96 }
  },
  tj: {
    user: { login: "tj", name: "TJ Holowaychuk", avatar_url: "https://avatars.githubusercontent.com/u/167?v=4", bio: "Creator of Apex, Commander, EJS, Koa, Mocha, Stylus, and many more.", public_repos: 300, followers: 50000, following: 45, html_url: "https://github.com/tj" },
    stats: { totalRepos: 300, totalStars: 310000, totalForks: 35000, totalFollowers: 50000, accountAge: 16, overallScore: 100, consistencyScore: 98, diversityScore: 100, impactScore: 100, collaborationScore: 94 }
  },
  mojombo: {
    user: { login: "mojombo", name: "Tom Preston-Werner", avatar_url: "https://avatars.githubusercontent.com/u/1?v=4", bio: "GitHub Cofounder, SemVer, Jekyll, Gravatar.", public_repos: 65, followers: 23200, following: 11, html_url: "https://github.com/mojombo" },
    stats: { totalRepos: 65, totalStars: 120000, totalForks: 15000, totalFollowers: 23200, accountAge: 17, overallScore: 96, consistencyScore: 85, diversityScore: 90, impactScore: 98, collaborationScore: 92 }
  },
  defunkt: {
    user: { login: "defunkt", name: "Chris Wanstrath", avatar_url: "https://avatars.githubusercontent.com/u/2?v=4", bio: "GitHub Cofounder.", public_repos: 107, followers: 21500, following: 210, html_url: "https://github.com/defunkt" },
    stats: { totalRepos: 107, totalStars: 95000, totalForks: 12000, totalFollowers: 21500, accountAge: 17, overallScore: 95, consistencyScore: 88, diversityScore: 92, impactScore: 96, collaborationScore: 90 }
  },
  mock_user: {
    "isGhost": false,
    "user": {
      "login": "mock_user",
      "name": "mock_user",
      "avatar_url": "https://avatars.githubusercontent.com/u/228856276?v=4",
      "bio": null,
      "company": null,
      "location": null,
      "blog": "",
      "twitter_username": null,
      "public_repos": 20,
      "followers": 0,
      "following": 0,
      "created_at": "2025-08-27T03:46:06Z",
      "html_url": "https://github.com/mock_user"
    },
    "stats": {
      "totalRepos": 9,
      "totalStars": 0,
      "totalForks": 0,
      "totalFollowers": 0,
      "accountAge": 0,
      "overallScore": 59,
      "consistencyScore": 60,
      "diversityScore": 58,
      "impactScore": 45,
      "collaborationScore": 65
    },
    "languages": [
      {
        "name": "HTML",
        "count": 4,
        "stars": 0,
        "percentage": 57
      },
      {
        "name": "JavaScript",
        "count": 2,
        "stars": 0,
        "percentage": 29
      },
      {
        "name": "Python",
        "count": 1,
        "stars": 0,
        "percentage": 14
      }
    ],
    "activity": {
      "totalEvents": 10,
      "eventTypes": {
        "PushEvent": 8,
        "ForkEvent": 1,
        "CreateEvent": 1
      }
    },
    "topRepos": [
      {
        "name": "immersethe_unseen",
        "description": null,
        "url": "https://github.com/mock_user/immersethe_unseen",
        "language": null,
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2026-02-21T05:23:31Z"
      },
      {
        "name": "Some-of-my-projects",
        "description": "Maje maje me banaya tha",
        "url": "https://github.com/mock_user/Some-of-my-projects",
        "language": "HTML",
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2026-02-18T15:50:48Z"
      },
      {
        "name": "suman",
        "description": null,
        "url": "https://github.com/mock_user/suman",
        "language": "HTML",
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2026-02-14T14:00:02Z"
      },
      {
        "name": "javascript",
        "description": null,
        "url": "https://github.com/mock_user/javascript",
        "language": "JavaScript",
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2026-02-07T14:40:13Z"
      },
      {
        "name": "SnW_website",
        "description": null,
        "url": "https://github.com/mock_user/SnW_website",
        "language": "HTML",
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2026-01-29T18:44:16Z"
      },
      {
        "name": "cultfit",
        "description": null,
        "url": "https://github.com/mock_user/cultfit",
        "language": "HTML",
        "stars": 0,
        "forks": 0,
        "issues": 0,
        "topics": [],
        "updatedAt": "2025-12-26T07:33:15Z"
      }
    ],
    "insights": [],
    "recommendations": {
      "projects": [],
      "topics": []
    },
    "opportunities": {
      "programs": [],
      "hackathons": []
    }
  }
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;
    const lowerUser = username.toLowerCase();

    // Check if we have a token
    const hasToken = !!process.env.GITHUB_TOKEN;

    // IF unauthenticated, Check for Demo Mocks
    if (!hasToken && demoMocks[lowerUser]) {
      return NextResponse.json(demoMocks[lowerUser]);
    }

    let user: GitHubUser | null = null;
    let repos: GitHubRepo[] | null = null;
    let events: GitHubEvent[] | null = null;

    const pageSize = hasToken ? 100 : 30;

    try {
      user = await fetchGitHub(`https://api.github.com/users/${username}`) as GitHubUser | null;
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }
    } catch (err) {
      if (err instanceof Error && err.message === "GitHub API rate limit exceeded") {
        if (demoMocks[lowerUser]) return NextResponse.json(demoMocks[lowerUser]);

        // --- GHOST MODE ---
        user = {
          login: username,
          name: username,
          avatar_url: `https://ui-avatars.com/api/?name=${username}&background=0D1117&color=10b981`,
          bio: "GitHub API rate limit exceeded. Activate Infinity Mode to view full profile.",
          public_repos: 0,
          followers: 0,
          following: 0,
          created_at: new Date().toISOString(),
          html_url: `https://github.com/${username}`,
          company: null,
          location: "Unknown",
          blog: null,
          twitter_username: null,
          public_gists: 0,
          updated_at: new Date().toISOString(),
          isGhost: true,
        } as any;
      } else {
        throw err;
      }
    }

    if (!user) return NextResponse.json({ error: "Failed to resolve user" }, { status: 500 });
    const activeUser = user as GitHubUser;

    // Sequential fetching to avoid burst limits
    try {
      repos = await fetchGitHub(`https://api.github.com/users/${username}/repos?per_page=${pageSize}&sort=updated`);
      events = await fetchGitHub(`https://api.github.com/users/${username}/events/public?per_page=${pageSize}`);
    } catch (err) {
      console.error("Secondary fetch failed:", err);
    }

    const repoList = repos || [];
    const eventList = events || [];

    const languages = analyzeLanguages(repoList);
    const activity = analyzeActivity(eventList);
    const insights = generateInsights(activeUser, repoList, languages, activity);
    const recommendations = generateRecommendations(languages, repoList);
    const opportunities = getOpportunities(languages, activity, repoList);

    const ownRepos = repoList.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((s, r) => s + r.stargazers_count, 0);
    const totalForks = ownRepos.reduce((s, r) => s + r.forks_count, 0);

    const accountAge = Math.floor(
      (Date.now() - new Date(activeUser.created_at).getTime()) / (1000 * 60 * 60 * 24 * 365)
    );

    const consistencyScore = activity.totalEvents ? Math.min(100, Math.round((activity.totalEvents / 30) * 100)) : 0;
    const diversityScore = languages.length ? Math.min(100, Math.round((languages.length / 5) * 100)) : 0;
    const impactScore = (totalStars > 0 || totalForks > 0) ? Math.min(100, Math.round(((totalStars + totalForks * 2) / 10) * 100)) : 0;
    const collaborationScore = activity.totalEvents ? Math.min(
      100,
      Math.round(
        (((activity.eventTypes["PullRequestEvent"] || 0) +
          (activity.eventTypes["PullRequestReviewEvent"] || 0) +
          (activity.eventTypes["IssuesEvent"] || 0) +
          (activity.eventTypes["IssueCommentEvent"] || 0)) /
          10) *
        100
      )
    ) : 0;
    const overallScore = Math.round(
      consistencyScore * 0.3 + diversityScore * 0.2 + impactScore * 0.3 + collaborationScore * 0.2
    );

    return NextResponse.json({
      isGhost: (activeUser as any).isGhost || false,
      user: {
        login: activeUser.login,
        name: activeUser.name,
        avatar_url: activeUser.avatar_url,
        bio: activeUser.bio,
        company: activeUser.company,
        location: activeUser.location,
        blog: activeUser.blog,
        twitter_username: activeUser.twitter_username,
        public_repos: activeUser.public_repos,
        followers: activeUser.followers,
        following: activeUser.following,
        created_at: activeUser.created_at,
        html_url: activeUser.html_url,
      },
      stats: {
        totalRepos: ownRepos.length,
        totalStars,
        totalForks,
        totalFollowers: activeUser.followers,
        accountAge,
        overallScore,
        consistencyScore,
        diversityScore,
        impactScore,
        collaborationScore,
      },
      languages,
      activity,
      topRepos: ownRepos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 6)
        .map((r) => ({
          name: r.name,
          description: r.description,
          url: r.html_url,
          language: r.language,
          stars: r.stargazers_count,
          forks: r.forks_count,
          issues: r.open_issues_count,
          topics: r.topics,
          updatedAt: r.updated_at,
        })),
      insights,
      recommendations,
      opportunities,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    const status = message === "GitHub API rate limit exceeded" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
