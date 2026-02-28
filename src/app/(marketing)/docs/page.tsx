import {
  BookOpen,
  Rocket,
  Code,
  Plug,
  Shield,
  Terminal,
  Settings,
  ArrowRight,
  Search,
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  {
    title: "Getting Started",
    description: "Install OpenClaw, deploy your first agent, and connect a channel in under 5 minutes.",
    icon: <Rocket className="w-6 h-6" />,
    href: "/docs/getting-started",
    color: "text-green-400 bg-green-500/10",
    articles: 4,
  },
  {
    title: "Core Concepts",
    description: "Understand agents, channels, skills, memory, and the OpenClaw architecture.",
    icon: <BookOpen className="w-6 h-6" />,
    href: "/docs/concepts",
    color: "text-blue-400 bg-blue-500/10",
    articles: 5,
  },
  {
    title: "API Reference",
    description: "Complete REST API documentation with authentication, endpoints, and examples.",
    icon: <Code className="w-6 h-6" />,
    href: "/docs/api-reference",
    color: "text-purple-400 bg-purple-500/10",
    articles: 6,
  },
  {
    title: "Integrations",
    description: "Connect Telegram, Discord, Slack, WhatsApp, and more messaging platforms.",
    icon: <Plug className="w-6 h-6" />,
    href: "/docs/integrations",
    color: "text-amber-400 bg-amber-500/10",
    articles: 4,
  },
  {
    title: "Deployment",
    description: "Deploy to your own VPS, Docker, or use CloudLaunch managed cloud hosting.",
    icon: <Terminal className="w-6 h-6" />,
    href: "/docs/deployment",
    color: "text-cyan-400 bg-cyan-500/10",
    articles: 3,
  },
  {
    title: "Security",
    description: "Authentication, permissions, encryption, and security best practices.",
    icon: <Shield className="w-6 h-6" />,
    href: "/docs/security",
    color: "text-red-400 bg-red-500/10",
    articles: 3,
  },
  {
    title: "Configuration",
    description: "Environment variables, SOUL.md, AGENTS.md, and skill configuration reference.",
    icon: <Settings className="w-6 h-6" />,
    href: "/docs/config",
    color: "text-orange-400 bg-orange-500/10",
    articles: 4,
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">
            Documentation
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Everything you need to deploy, configure, and manage AI agents with
            OpenClaw and CloudLaunch.
          </p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documentation..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            />
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="glass-card p-6 group hover:border-white/20 transition-all hover:glow-sm"
            >
              <div className={`inline-flex p-3 rounded-xl ${cat.color} mb-4`}>
                {cat.icon}
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {cat.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {cat.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground/60">
                  {cat.articles} articles
                </span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-16 glass-card p-8">
          <h2 className="text-xl font-bold text-foreground mb-6">Popular Pages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { title: "5-Minute Quick Start", href: "/docs/getting-started#quick-start" },
              { title: "Telegram Bot Setup", href: "/docs/integrations/telegram" },
              { title: "SOUL.md Configuration", href: "/docs/config/soul" },
              { title: "REST API Authentication", href: "/docs/api-reference#auth" },
              { title: "Docker Deployment", href: "/docs/deployment/docker" },
              { title: "Skill Development", href: "/docs/concepts/skills" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-secondary transition-colors text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowRight className="w-3 h-3 text-primary" />
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
