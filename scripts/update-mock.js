const fs = require('fs');

const user = {
    login: "sujanyd",
    name: "sujanyd",
    avatar_url: "https://avatars.githubusercontent.com/u/228856276?v=4",
    bio: null,
    company: null,
    location: null,
    blog: "",
    twitter_username: null,
    public_repos: 20,
    followers: 0,
    following: 0,
    created_at: "2025-08-27T03:46:06Z",
    html_url: "https://github.com/sujanyd"
};

const repos = require("../sujanyd_repos.json");
const events = require("../sujanyd_events.json");

const ownRepos = repos.filter(r => !r.fork);
const totalStars = ownRepos.reduce((s, r) => s + r.stargazers_count, 0);
const totalForks = ownRepos.reduce((s, r) => s + r.forks_count, 0);
const accountAge = Math.floor((Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24 * 365));

// Analyze Languages
const langMap = {};
ownRepos.forEach(r => {
    if (r.language) {
        if (!langMap[r.language]) langMap[r.language] = { count: 0, stars: 0 };
        langMap[r.language].count++;
        langMap[r.language].stars += r.stargazers_count;
    }
});
const totalLangRepos = Object.values(langMap).reduce((s, l) => s + l.count, 0);
const languages = Object.entries(langMap)
    .map(([name, data]) => ({
        name,
        count: data.count,
        stars: data.stars,
        percentage: totalLangRepos > 0 ? Math.round((data.count / totalLangRepos) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

// Analyze Activity
const eventTypes = {};
events.forEach(e => {
    eventTypes[e.type] = (eventTypes[e.type] || 0) + 1;
});
const activity = {
    totalEvents: events.length,
    eventTypes
};

// Scores
const consistencyScore = activity.totalEvents ? Math.min(100, Math.round((activity.totalEvents / 100) * 100)) : 0;
const diversityScore = languages.length ? Math.min(100, Math.round((languages.length / 8) * 100)) : 0;
const impactScore = (totalStars > 0 || totalForks > 0) ? Math.min(100, Math.round(((totalStars + totalForks * 2) / 50) * 100)) : 0;
const colabEvents = (eventTypes["PullRequestEvent"] || 0) + (eventTypes["PullRequestReviewEvent"] || 0) + (eventTypes["IssuesEvent"] || 0) + (eventTypes["IssueCommentEvent"] || 0);
const collaborationScore = activity.totalEvents ? Math.min(100, Math.round((colabEvents / 30) * 100)) : 0;
const overallScore = Math.round(consistencyScore * 0.3 + diversityScore * 0.2 + impactScore * 0.3 + collaborationScore * 0.2);

const mockData = {
    isGhost: false,
    user,
    stats: {
        totalRepos: ownRepos.length,
        totalStars,
        totalForks,
        totalFollowers: user.followers,
        accountAge,
        overallScore,
        consistencyScore,
        diversityScore,
        impactScore,
        collaborationScore
    },
    languages,
    activity,
    topRepos: ownRepos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6).map(r => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        issues: r.open_issues_count,
        topics: r.topics,
        updatedAt: r.updated_at
    })),
    insights: [],
    recommendations: { projects: [], topics: [] },
    opportunities: { programs: [], hackathons: [] }
};

const routeFile = 'app/api/github/[username]/route.ts';
let routeContent = fs.readFileSync(routeFile, 'utf8');

// Replace the existing sujanyd mock
const mockStart = routeContent.indexOf('"sujanyd": {');
if (mockStart !== -1) {
    let depth = 0;
    let mockEnd = -1;
    for (let i = mockStart + 11; i < routeContent.length; i++) {
        if (routeContent[i] === '{') depth++;
        if (routeContent[i] === '}') {
            depth--;
            if (depth === 0) {
                mockEnd = i + 1;
                break;
            }
        }
    }

    if (mockEnd !== -1) {
        const newMock = '"sujanyd": ' + JSON.stringify(mockData, null, 2);
        routeContent = routeContent.substring(0, mockStart) + newMock + routeContent.substring(mockEnd);
        fs.writeFileSync(routeFile, routeContent);
        console.log("Mock updated successfully!");
    } else {
        console.log("Could not find end of mock.");
    }
} else {
    console.log("Could not find mock start.");
}
