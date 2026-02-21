"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Code,
  ExternalLink,
  Filter,
  GraduationCap,
  Heart,
  MapPin,
  Rocket,
  Search,
  Shield,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const programs = [
  {
    name: "Google Summer of Code",
    org: "Google",
    description: "A global, online program focused on bringing new contributors into open source software development. GSoC contributors work with an open source organization on a 175-hour or 350-hour programming project under the guidance of mentors.",
    timeline: "Applications: March - April 2026",
    url: "https://summerofcode.withgoogle.com",
    status: "active",
    type: "Mentorship",
    stipend: "$1,500 - $6,600",
    location: "Remote",
    duration: "12-22 weeks",
    eligibility: "New contributors (students or non-students)",
    tags: ["Paid", "Remote", "Mentorship"],
    difficulty: "Intermediate",
    tips: "Choose an organization early, contribute to their codebase before applications open, and write a detailed proposal.",
  },
  {
    name: "MLH Fellowship",
    org: "Major League Hacking",
    description: "A 12-week fellowship program where you contribute to open source projects used by millions. You'll work in small groups with a mentor and participate in a curriculum focused on software engineering best practices.",
    timeline: "Next Batch: Summer 2026",
    url: "https://fellowship.mlh.io",
    status: "upcoming",
    type: "Fellowship",
    stipend: "$1,000 - $5,000",
    location: "Remote",
    duration: "12 weeks",
    eligibility: "Open to students and early-career devs globally",
    tags: ["Paid", "Remote", "Open Source"],
    difficulty: "Beginner",
    tips: "Showcase your collaborative skills and your passion for learning. Previous hackathon experience is a plus.",
  },
  {
    name: "Outreachy",
    org: "Software Freedom Conservancy",
    description: "Paid, remote internships for people from groups traditionally underrepresented in tech. Outreachy interns work on open source projects with mentorship from experienced developers.",
    timeline: "May - Aug | Dec - Mar",
    url: "https://www.outreachy.org",
    status: "upcoming",
    type: "Internship",
    stipend: "$7,000",
    location: "Remote",
    duration: "3 months",
    eligibility: "People underrepresented in tech",
    tags: ["Paid", "Remote", "Diversity"],
    difficulty: "Beginner",
    tips: "Focus on making quality contributions during the contribution period. Your engagement with the community is as important as your code.",
  },
  {
    name: "LFX Mentorship",
    org: "The Linux Foundation",
    description: "A platform for open source projects to provide mentorships to developers. Projects include CNCF (Kubernetes), Hyperledger, and more.",
    timeline: "Term applications: Mar, June, Sept",
    url: "https://lfx.linuxfoundation.org/mentorship",
    status: "active",
    type: "Mentorship",
    stipend: "$3,000 - $6,000",
    location: "Remote",
    duration: "12 weeks",
    eligibility: "Students and beginning developers",
    tags: ["Paid", "Remote", "Infrastructure"],
    difficulty: "Advanced",
    tips: "Choose a project you are genuinely interested in. Read their documentation and join their mailing lists early.",
  },
  {
    name: "GitHub Octernships",
    org: "GitHub",
    description: "GitHub Octernships connects students with industry partners for paid internships. Students gain hands-on experience by working on real-world projects, gaining technical skills and industry exposure.",
    timeline: "Multiple cycles through the year",
    url: "https://education.github.com/octernships",
    status: "active",
    type: "internship",
    tags: ["$500+/mo", "Remote/Hybrid", "1-3 months"],
    difficulty: "Intermediate",
    eligibility: "Global student community members",
  },
  {
    name: "Summer of Bitcoin",
    org: "Summer of Bitcoin",
    description: "A global program that matches students with open source projects in the Bitcoin ecosystem. Learn about cryptography, distributed systems, and blockchain while being mentored by elite developers.",
    timeline: "Feb - July 2026",
    url: "https://www.summerofbitcoin.org",
    status: "active",
    type: "fellowship",
    tags: ["BitCoin/USD", "Remote", "12 weeks"],
    difficulty: "Advanced",
    eligibility: "University students worldwide",
  },
];

const hackathons = [
  {
    name: "ETHGlobal London",
    org: "ETHGlobal",
    description: "The world's leading Ethereum hackathon series, bringing together developers to build decentralized applications.",
    date: "April 2026",
    location: "London, UK",
    type: "In-person",
    prize: "$50,000+",
    domain: "Web3",
    tags: ["Blockchain", "Ethereum", "Web3"],
    difficulty: "Intermediate",
    url: "https://ethglobal.com/events/london2026",
  },
  {
    name: "ShellHacks",
    org: "FIU",
    description: "Florida's largest hackathon with diverse tracks and beginner-friendly community support.",
    date: "Sept 2026",
    location: "Miami, FL",
    type: "Hybrid",
    prize: "$20,000+",
    domain: "General",
    tags: ["General", "University"],
    difficulty: "Beginner",
    url: "https://shellhacks.net",
  },
  {
    name: "HackMIT",
    org: "MIT",
    description: "One of the premier collegiate hackathons with industry mentors and sponsors.",
    date: "September 2026",
    location: "Cambridge, MA + Online",
    domain: "General",
    difficulty: "Intermediate",
    url: "https://hackmit.org",
    prize: "$50K+",
    type: "Hybrid",
    tags: ["General", "University"],
  },
  {
    name: "PennApps",
    org: "University of Pennsylvania",
    description: "America's oldest collegiate hackathon with diverse tracks and beginner-friendly workshops.",
    date: "Fall 2026",
    location: "Philadelphia, PA + Online",
    domain: "General",
    difficulty: "Beginner",
    url: "https://pennapps.com",
    prize: "$30K+",
    type: "Hybrid",
    tags: ["General", "University"],
  },
  {
    name: "AI/ML Buildathon",
    org: "Devpost",
    description: "Build innovative AI and machine learning applications with cutting-edge models.",
    date: "Ongoing quarterly",
    location: "Online",
    domain: "AI/ML",
    difficulty: "Advanced",
    url: "https://devpost.com",
    prize: "$25K+",
    type: "Online",
    tags: ["AI", "ML", "Online"],
  },
  {
    name: "TreeHacks (Stanford)",
    org: "Stanford University",
    description: "Stanford's flagship hackathon focusing on health, sustainability, and education.",
    date: "February 2026",
    location: "Stanford, CA + Online",
    domain: "Social Good",
    difficulty: "Intermediate",
    url: "https://www.treehacks.com",
    prize: "$50K+",
    type: "Hybrid",
    tags: ["Social Good", "University"],
  },
  {
    name: "Junction (Helsinki)",
    org: "Junction",
    description: "Europe's largest hackathon bringing together thousands of developers.",
    date: "November 2026",
    location: "Helsinki, Finland + Online",
    domain: "General",
    difficulty: "Intermediate",
    url: "https://www.hackjunction.com",
    prize: "Awards + Prizes",
    type: "Hybrid",
    tags: ["General", "Europe"],
  },
  {
    name: "CalHacks",
    org: "UC Berkeley",
    description: "UC Berkeley's massive hackathon with tracks in AI, sustainability, and fintech.",
    date: "October 2026",
    location: "Berkeley, CA + Online",
    domain: "General",
    difficulty: "Intermediate",
    url: "https://calhacks.io",
    prize: "$75K+",
    type: "Hybrid",
    tags: ["General", "University"],
  },
  {
    name: "HackTheBox CTF",
    org: "Hack The Box",
    description: "Cybersecurity capture-the-flag competition with real-world security challenges.",
    date: "Multiple events in 2026",
    location: "Online",
    domain: "Security",
    difficulty: "Advanced",
    url: "https://www.hackthebox.com",
    prize: "$50K+",
    type: "Online",
    tags: ["Security", "CTF"],
  },
  {
    name: "Google Hash Code",
    org: "Google",
    description: "Team-based programming competition by Google solving real engineering problems.",
    date: "February - April 2026",
    location: "Online + Hubs",
    domain: "Algorithms",
    difficulty: "Advanced",
    url: "https://codingcompetitions.withgoogle.com",
    prize: "Google Swag + Awards",
    type: "Hybrid",
    tags: ["Algorithms", "Competitive Programming"],
  },
  {
    name: "AngelHack Global",
    org: "AngelHack",
    description: "Global hackathon series with mentorship from industry leaders and startup founders.",
    date: "Quarterly in 2026",
    location: "Multiple Cities + Online",
    domain: "Startup",
    difficulty: "Intermediate",
    url: "https://angelhack.com",
    prize: "$100K+",
    type: "Hybrid",
    tags: ["Startup", "Global"],
  },
  {
    name: "HackTX",
    org: "University of Texas",
    description: "University of Texas' premier hackathon with major sponsor tracks.",
    date: "November 2026",
    location: "Austin, TX + Online",
    domain: "General",
    difficulty: "Beginner",
    url: "https://hacktx.com",
    prize: "$20K+",
    type: "Hybrid",
    tags: ["General", "University"],
  },
  {
    name: "DeveloperWeek Hackathon",
    org: "DeveloperWeek",
    description: "Part of the largest developer conference with enterprise and startup tracks.",
    date: "February 2026",
    location: "San Francisco + Online",
    domain: "DevTools",
    difficulty: "Intermediate",
    url: "https://www.developerweek.com",
    prize: "$50K+",
    type: "Hybrid",
    tags: ["DevTools", "Conference"],
  },
  {
    name: "Hack4Bengal",
    org: "Hack4Bengal Community",
    description: "Eastern India's largest community hackathon focusing on impactful solutions.",
    date: "June 2026",
    location: "Kolkata, India + Online",
    domain: "Social Good",
    difficulty: "Beginner",
    url: "https://hack4bengal.tech",
    prize: "Awards + Swag",
    type: "Hybrid",
    tags: ["Social Good", "Community"],
  },
  {
    name: "HackZurich",
    org: "HackZurich",
    description: "Europe's largest hackathon bringing together 700+ hackers in Switzerland.",
    date: "September 2026",
    location: "Zurich, Switzerland",
    domain: "General",
    difficulty: "Intermediate",
    url: "https://hackzurich.com",
    prize: "CHF 100K+",
    type: "In-person",
    tags: ["General", "Europe"],
  },
];

const learningResources = [
  {
    name: "FreeCodeCamp",
    description: "A comprehensive open source curriculum for full-stack development and certifications.",
    type: "Curriculum",
    topic: "Full Stack",
    url: "https://www.freecodecamp.org",
    difficulty: "Beginner",
    tags: ["Free", "Certification"],
    icon: BookOpen,
  },
  {
    name: "First Contributions",
    description: "A hands-on tutorial to guide beginners through making their first open source contribution.",
    url: "https://github.com/firstcontributions/first-contributions",
    type: "Tutorial",
    difficulty: "Beginner",
    icon: Heart,
  },
  {
    name: "Good First Issues",
    description: "Curated list of easy issues across popular open source projects, updated daily.",
    url: "https://goodfirstissues.com",
    type: "Issue Finder",
    difficulty: "Beginner",
    icon: Search,
  },
  {
    name: "Up For Grabs",
    description: "A list of projects with curated tasks specifically designed for new contributors.",
    url: "https://up-for-grabs.net",
    type: "Issue Finder",
    difficulty: "Beginner",
    icon: Zap,
  },
  {
    name: "CodeTriage",
    description: "Help out your favorite open source projects and become a better developer while doing it.",
    url: "https://www.codetriage.com",
    type: "Contribution Platform",
    difficulty: "Intermediate",
    icon: Code,
  },
  {
    name: "Open Source Guide",
    description: "GitHub's comprehensive guide to starting and sustaining open source projects.",
    url: "https://opensource.guide",
    type: "Documentation",
    difficulty: "Beginner",
    icon: BookOpen,
  },
  {
    name: "Awesome for Beginners",
    description: "A curated list of awesome beginners-friendly projects across multiple languages.",
    url: "https://github.com/MunGell/awesome-for-beginners",
    type: "Project List",
    difficulty: "Beginner",
    icon: Star,
  },
  {
    name: "The Odin Project",
    description: "Free full-stack curriculum to learn web development while contributing to open source.",
    url: "https://www.theodinproject.com",
    type: "Curriculum",
    difficulty: "Beginner",
    icon: GraduationCap,
  },
  {
    name: "24 Pull Requests",
    description: "Encourages contributions to open source projects during December as gifts to the community.",
    url: "https://24pullrequests.com",
    type: "Campaign",
    difficulty: "Beginner",
    icon: Heart,
  },
  {
    name: "OWASP Projects",
    description: "Contribute to security-focused open source projects maintained by the OWASP community.",
    url: "https://owasp.org/projects/",
    type: "Security",
    difficulty: "Intermediate",
    icon: Shield,
  },
];

const domains = ["All", "General", "Web3", "AI/ML", "Science", "Social Good", "Security", "Algorithms", "Startup", "DevTools"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];
const types = ["All", "mentorship", "program", "fellowship", "internship"];

const typeIcons: Record<string, typeof Trophy> = {
  mentorship: Award,
  program: Rocket,
  fellowship: Trophy,
  internship: Users,
};

export function OpportunitiesExplorer() {
  const [activeTab, setActiveTab] = useState<"programs" | "hackathons" | "resources">("programs");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredPrograms = programs.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || p.type === selectedType;
    const matchesDifficulty = selectedDifficulty === "All" || p.difficulty === selectedDifficulty;
    return matchesSearch && matchesType && matchesDifficulty;
  });

  const filteredHackathons = hackathons.filter((h) => {
    const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDomain = selectedDomain === "All" || h.domain === selectedDomain;
    const matchesDifficulty = selectedDifficulty === "All" || h.difficulty === selectedDifficulty;
    return matchesSearch && matchesDomain && matchesDifficulty;
  });

  const filteredLearningResources = learningResources.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === "All" || r.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="w-full px-4 lg:px-8 py-16 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-20 relative"
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic uppercase leading-none">
          Discover <br />
          <span className="text-accent extreme-glow-yellow inline-block hover:scale-110 transition-transform cursor-default">Opportunities</span>
        </h1>
        <p className="mt-8 text-muted-foreground max-w-2xl mx-auto font-black uppercase tracking-[0.3em] text-xs italic">
          Accelerate your journey through <span className="text-primary underline decoration-2 underline-offset-4">elite programs</span> & fellowships
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12"
      >
        {/* Summary cards - Crazy Style */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="p-8 rounded-[2rem] engraved-box backdrop-blur-3xl text-center shadow-[0_0_40px_-15px_rgba(30,144,255,0.2)] hover:border-primary/30 transition-all group"
          >
            <p className="text-5xl font-black text-primary tracking-tighter group-hover:scale-110 transition-transform">{programs.length}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-2">Active Programs</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="p-8 rounded-[2rem] engraved-box backdrop-blur-3xl text-center shadow-[0_0_40px_-15px_rgba(255,215,0,0.2)] hover:border-accent/30 transition-all group"
          >
            <p className="text-5xl font-black text-accent tracking-tighter group-hover:scale-110 transition-transform">{hackathons.length}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-2">Global Hackathons</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="p-8 rounded-[2rem] engraved-box backdrop-blur-3xl text-center shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] hover:border-border/40 transition-all group"
          >
            <p className="text-5xl font-black text-foreground tracking-tighter group-hover:scale-110 transition-transform">{learningResources.length}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-2">Elite Resources</p>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search opportunities..."
              className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground">Difficulty:</span>
            <div className="flex gap-1 flex-wrap">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={cn(
                    "px-3 py-1 rounded-md text-xs font-medium transition-colors",
                    selectedDifficulty === d
                      ? "bg-primary/10 text-primary border border-primary/30"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-1 p-1 rounded-lg bg-secondary/50 border border-border/50 w-fit mb-6">
          {(["programs", "hackathons", "resources"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize",
                activeTab === tab
                  ? tab === "hackathons" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab === "programs" ? "Programs & Fellowships" : tab === "hackathons" ? "Hackathons" : "Learning Resources"}
            </button>
          ))}
        </div>

        {activeTab === "programs" && (
          <div className="mb-4 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">Type:</span>
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-colors capitalize",
                  selectedType === t
                    ? "bg-primary/10 text-primary border border-primary/30"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {t === "All" ? "All Types" : t}
              </button>
            ))}
          </div>
        )}

        {activeTab === "hackathons" && (
          <div className="mb-4 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">Domain:</span>
            {domains.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDomain(d)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-colors",
                  selectedDomain === d
                    ? "bg-accent/10 text-accent border border-accent/30"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {activeTab === "programs" && (
        <div className="flex flex-col gap-4">
          {filteredPrograms.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-sm">No programs match your filters.</p>
            </div>
          ) : (
            filteredPrograms.map((program, i) => {
              const Icon = typeIcons[program.type] || Rocket;
              return (
                <motion.a
                  key={program.name}
                  href={program.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="group flex flex-col sm:flex-row items-start gap-4 p-5 rounded-xl engraved-box hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                        {program.name}
                      </h3>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] px-1.5 py-0 border-0",
                          program.status === "active" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                        )}
                      >
                        {program.status === "active" ? "Active Now" : "Upcoming"}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-secondary text-secondary-foreground capitalize">
                        {program.type}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{program.org}</p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {program.description}
                    </p>
                    {program.eligibility && (
                      <div className="mt-2 flex items-center gap-2 text-xs font-black italic text-accent uppercase tracking-wider">
                        <Trophy className="w-3 h-3" />
                        Eligibility: {program.eligibility}
                      </div>
                    )}
                    {program.tips && (
                      <div className="mt-3 p-3 rounded-xl bg-primary/5 border border-primary/10 text-xs italic leading-relaxed text-muted-foreground">
                        <span className="font-black text-primary uppercase not-italic mr-1">Insider Tip:</span>
                        {program.tips}
                      </div>
                    )}
                    <div className="mt-3 flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {program.timeline}
                      </span>
                      <div className="flex gap-1.5">
                        {program.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0 border-border text-foreground">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              );
            })
          )}
        </div>
      )}

      {activeTab === "hackathons" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHackathons.length === 0 ? (
            <div className="col-span-full text-center py-16 text-muted-foreground">
              <p className="text-sm">No hackathons match your filters.</p>
            </div>
          ) : (
            filteredHackathons.map((hackathon, i) => (
              <motion.a
                key={hackathon.name}
                href={hackathon.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="group flex flex-col p-5 rounded-xl engraved-box hover:border-accent/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                    {hackathon.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0 group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {hackathon.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-accent/10 text-accent">
                    {hackathon.domain}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-secondary text-secondary-foreground">
                    {hackathon.difficulty}
                  </Badge>
                  {hackathon.prize && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 border-0 bg-primary/10 text-primary">
                      {hackathon.prize}
                    </Badge>
                  )}
                </div>
                <div className="mt-3 flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {hackathon.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {hackathon.location}
                  </span>
                </div>
              </motion.a>
            ))
          )}
        </div>
      )}

      {activeTab === "resources" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLearningResources.length === 0 ? (
            <div className="col-span-full text-center py-20 text-muted-foreground bg-card/20 rounded-[2rem] border border-white/5">
              <p className="text-sm font-black uppercase tracking-widest italic">No elite resources match your search.</p>
            </div>
          ) : (
            filteredLearningResources.map((resource, i) => {
              const Icon = resource.icon || BookOpen;
              return (
                <motion.a
                  key={resource.name}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group flex flex-col p-8 rounded-[2rem] engraved-box hover:border-primary/30 transition-all shadow-[0_0_40px_-10px_rgba(30,144,255,0.2)]"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors border border-primary/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-black tracking-tighter text-foreground group-hover:text-primary transition-colors truncate uppercase italic">
                        {resource.name}
                      </h3>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{resource.type}</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1 italic">
                    {resource.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">{resource.topic}</span>
                    <div className="flex gap-2">
                      {resource.tags?.map(tag => (
                        <span key={tag} className="text-[8px] font-black border border-white/10 px-1.5 py-0.5 rounded bg-white/5 text-muted-foreground uppercase">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
