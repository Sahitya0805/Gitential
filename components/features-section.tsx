"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BookOpen,
  BrainCircuit,
  Code2,
  GitCompare,
  GitPullRequest,
  Globe,
  LineChart,
  Target,
  Users,
} from "lucide-react";

const features = [
  {
    icon: LineChart,
    title: "Contribution Analytics",
    description:
      "Visualize your commit patterns, contribution heatmaps, and coding streaks with interactive charts that reveal your development habits.",
    accent: false,
  },
  {
    icon: Code2,
    title: "Language Proficiency Map",
    description:
      "See your skill distribution across programming languages with weighted analysis based on repo size, stars, and activity.",
    accent: true,
  },
  {
    icon: GitCompare,
    title: "Profile Comparison",
    description:
      "Compare two GitHub profiles side-by-side to see strengths, differences, and learn from top developers in your field.",
    accent: false,
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Insights",
    description:
      "Get personalized, constructive suggestions to improve your open-source impact, profile quality, and contribution consistency.",
    accent: true,
  },
  {
    icon: Target,
    title: "Project Recommendations",
    description:
      "Discover beginner-friendly issues and projects perfectly aligned with your skills, interests, and growth goals.",
    accent: false,
  },
  {
    icon: Globe,
    title: "Opportunity Discovery",
    description:
      "Find active open-source programs, mentorships, fellowships, and competitions that match your developer profile.",
    accent: true,
  },
  {
    icon: Activity,
    title: "Hackathon Radar",
    description:
      "Browse upcoming hackathons filtered by domain, difficulty, and format with deadlines and relevance matching.",
    accent: false,
  },
  {
    icon: GitPullRequest,
    title: "Collaboration Patterns",
    description:
      "Understand your collaboration style through PR activity, code reviews, and issue participation metrics.",
    accent: true,
  },
  {
    icon: BookOpen,
    title: "Growth Timeline",
    description:
      "See your development journey over time with milestone tracking, language evolution, and contribution growth charts.",
    accent: false,
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-medium uppercase tracking-widest text-accent mb-4">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Everything You Need to{" "}
            <span className="text-primary glow-text">Level Up</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A comprehensive suite of tools designed to analyze, compare, and
            accelerate your open-source developer journey.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative p-6 rounded-xl engraved-box backdrop-blur-sm transition-all hover:border-primary/30"
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${feature.accent ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"} mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
