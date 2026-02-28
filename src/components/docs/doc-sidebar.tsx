"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Rocket,
  Code,
  Settings,
  Plug,
  Shield,
  Terminal,
  ChevronDown,
  ChevronRight,
  Search,
} from "lucide-react";

interface DocSection {
  title: string;
  icon: React.ReactNode;
  items: { title: string; href: string }[];
}

const SECTIONS: DocSection[] = [
  {
    title: "Getting Started",
    icon: <Rocket className="w-4 h-4" />,
    items: [
      { title: "Introduction", href: "/docs/getting-started" },
      { title: "Installation", href: "/docs/getting-started#installation" },
      { title: "Quick Start", href: "/docs/getting-started#quick-start" },
      { title: "Configuration", href: "/docs/getting-started#configuration" },
    ],
  },
  {
    title: "Core Concepts",
    icon: <BookOpen className="w-4 h-4" />,
    items: [
      { title: "Agents", href: "/docs/concepts/agents" },
      { title: "Channels", href: "/docs/concepts/channels" },
      { title: "Skills", href: "/docs/concepts/skills" },
      { title: "Memory & Context", href: "/docs/concepts/memory" },
      { title: "Heartbeats", href: "/docs/concepts/heartbeats" },
    ],
  },
  {
    title: "API Reference",
    icon: <Code className="w-4 h-4" />,
    items: [
      { title: "Overview", href: "/docs/api-reference" },
      { title: "Authentication", href: "/docs/api-reference#auth" },
      { title: "Agents API", href: "/docs/api-reference#agents" },
      { title: "Deployments API", href: "/docs/api-reference#deployments" },
      { title: "Backups API", href: "/docs/api-reference#backups" },
      { title: "Webhooks", href: "/docs/api-reference#webhooks" },
    ],
  },
  {
    title: "Integrations",
    icon: <Plug className="w-4 h-4" />,
    items: [
      { title: "Telegram", href: "/docs/integrations/telegram" },
      { title: "Discord", href: "/docs/integrations/discord" },
      { title: "Slack", href: "/docs/integrations/slack" },
      { title: "WhatsApp", href: "/docs/integrations/whatsapp" },
    ],
  },
  {
    title: "Deployment",
    icon: <Terminal className="w-4 h-4" />,
    items: [
      { title: "VPS Setup", href: "/docs/deployment/vps" },
      { title: "Docker", href: "/docs/deployment/docker" },
      { title: "CloudLaunch Cloud", href: "/docs/deployment/cloud" },
    ],
  },
  {
    title: "Security",
    icon: <Shield className="w-4 h-4" />,
    items: [
      { title: "Authentication", href: "/docs/security/auth" },
      { title: "Permissions", href: "/docs/security/permissions" },
      { title: "Best Practices", href: "/docs/security/best-practices" },
    ],
  },
  {
    title: "Configuration",
    icon: <Settings className="w-4 h-4" />,
    items: [
      { title: "Environment Variables", href: "/docs/config/env" },
      { title: "SOUL.md", href: "/docs/config/soul" },
      { title: "AGENTS.md", href: "/docs/config/agents" },
      { title: "Skills Config", href: "/docs/config/skills" },
    ],
  },
];

interface DocSidebarProps {
  currentPath?: string;
}

export function DocSidebar({ currentPath }: DocSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(SECTIONS.map((s) => s.title))
  );
  const [search, setSearch] = useState("");

  function toggleSection(title: string) {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }

  const filteredSections = search
    ? SECTIONS.map((s) => ({
        ...s,
        items: s.items.filter((i) =>
          i.title.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter((s) => s.items.length > 0)
    : SECTIONS;

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border h-screen sticky top-0 overflow-y-auto bg-card/50">
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search docs..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
      <nav className="p-3 space-y-1">
        {filteredSections.map((section) => (
          <div key={section.title}>
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              {section.icon}
              <span className="flex-1 text-left">{section.title}</span>
              {expandedSections.has(section.title) ? (
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
              )}
            </button>
            {expandedSections.has(section.title) && (
              <div className="ml-5 pl-3 border-l border-border space-y-0.5 mt-1 mb-2">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-1.5 rounded-md text-sm transition-colors ${
                      currentPath === item.href
                        ? "text-primary bg-primary/10 font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
