export type SkillCategory = "all" | "productivity" | "social" | "dev-tools" | "finance" | "entertainment" | "security";

export interface SkillReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MarketplaceSkill {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  longDescription: string;
  features: string[];
  category: SkillCategory;
  author: string;
  authorAvatar?: string;
  version: string;
  downloads: number;
  rating: number;
  reviewCount: number;
  price: number; // 0 = free
  tags: string[];
  screenshots: string[];
  changelog: { version: string; date: string; changes: string[] }[];
  createdAt: string;
  updatedAt: string;
  featured?: boolean;
  trending?: boolean;
}

export interface InstalledSkill {
  skillId: string;
  skill: MarketplaceSkill;
  agentId: string;
  agentName: string;
  installedAt: string;
  enabled: boolean;
  installedVersion: string;
  updateAvailable?: string;
}

export const CATEGORIES: { value: SkillCategory; label: string; icon: string }[] = [
  { value: "all", label: "All", icon: "🏪" },
  { value: "productivity", label: "Productivity", icon: "⚡" },
  { value: "social", label: "Social", icon: "💬" },
  { value: "dev-tools", label: "Dev Tools", icon: "🛠️" },
  { value: "finance", label: "Finance", icon: "💰" },
  { value: "entertainment", label: "Entertainment", icon: "🎮" },
  { value: "security", label: "Security", icon: "🔒" },
];

export const SAMPLE_SKILLS: MarketplaceSkill[] = [
  {
    id: "1",
    name: "Weather Pro",
    slug: "weather-pro",
    icon: "🌤️",
    description: "Advanced weather forecasts with alerts and historical data.",
    longDescription: "Weather Pro brings comprehensive meteorological data to your agent. Get current conditions, 7-day forecasts, severe weather alerts, and historical weather patterns for any location worldwide. Supports multiple data sources including Open-Meteo and wttr.in.",
    features: ["7-day forecasts", "Severe weather alerts", "Historical data", "Multi-source aggregation", "Location auto-detect"],
    category: "productivity",
    author: "OpenClaw Labs",
    version: "2.1.0",
    downloads: 12450,
    rating: 4.8,
    reviewCount: 234,
    price: 0,
    tags: ["weather", "alerts", "forecast"],
    screenshots: [],
    changelog: [
      { version: "2.1.0", date: "2026-02-15", changes: ["Added severe weather alerts", "Improved accuracy"] },
      { version: "2.0.0", date: "2026-01-10", changes: ["Complete rewrite", "Multi-source support"] },
    ],
    createdAt: "2025-06-01",
    updatedAt: "2026-02-15",
    featured: true,
    trending: true,
  },
  {
    id: "2",
    name: "Smart Email Manager",
    slug: "smart-email",
    icon: "📧",
    description: "AI-powered email triage, drafting, and automation via IMAP/SMTP.",
    longDescription: "Let your agent handle email like a pro. Smart Email Manager connects via IMAP/SMTP to read, categorize, draft, and send emails. Features AI-powered triage that prioritizes important messages and auto-drafts replies based on context.",
    features: ["AI email triage", "Auto-draft replies", "Priority inbox", "Template system", "Multi-account support"],
    category: "productivity",
    author: "InboxZero",
    version: "3.0.2",
    downloads: 8920,
    rating: 4.6,
    reviewCount: 189,
    price: 0,
    tags: ["email", "automation", "productivity"],
    screenshots: [],
    changelog: [
      { version: "3.0.2", date: "2026-02-20", changes: ["Bug fixes for Gmail OAuth"] },
    ],
    createdAt: "2025-03-15",
    updatedAt: "2026-02-20",
    trending: true,
  },
  {
    id: "3",
    name: "X Algorithm Mastery",
    slug: "x-algorithm",
    icon: "🐦",
    description: "Optimize your X/Twitter posts for maximum reach and engagement.",
    longDescription: "Leverage deep knowledge of the X algorithm to craft posts that go viral. This skill analyzes your content against algorithm rules, suggests optimal posting times, and helps you avoid reach-killing mistakes.",
    features: ["Algorithm analysis", "Optimal timing", "Engagement scoring", "Thread optimization", "Hashtag strategy"],
    category: "social",
    author: "SocialGrowth",
    version: "1.5.0",
    downloads: 15200,
    rating: 4.9,
    reviewCount: 412,
    price: 4.99,
    tags: ["twitter", "social-media", "growth"],
    screenshots: [],
    changelog: [
      { version: "1.5.0", date: "2026-02-25", changes: ["Updated for latest algorithm changes"] },
    ],
    createdAt: "2025-08-10",
    updatedAt: "2026-02-25",
    featured: true,
    trending: true,
  },
  {
    id: "4",
    name: "Spotify Controller",
    slug: "spotify-controller",
    icon: "🎵",
    description: "Control Spotify playback, manage playlists, and get recommendations.",
    longDescription: "Full Spotify integration for your agent. Play songs, manage queues, create playlists, and get personalized recommendations. Control playback across all your devices.",
    features: ["Playback control", "Playlist management", "Smart recommendations", "Multi-device", "Queue management"],
    category: "entertainment",
    author: "MusicAI",
    version: "2.0.0",
    downloads: 6780,
    rating: 4.7,
    reviewCount: 156,
    price: 0,
    tags: ["spotify", "music", "playback"],
    screenshots: [],
    changelog: [
      { version: "2.0.0", date: "2026-01-30", changes: ["Added playlist generation", "Multi-device support"] },
    ],
    createdAt: "2025-05-20",
    updatedAt: "2026-01-30",
    trending: true,
  },
  {
    id: "5",
    name: "Git Workflow Pro",
    slug: "git-workflow",
    icon: "🔀",
    description: "Advanced Git management — branches, PRs, conflicts, and automation.",
    longDescription: "Supercharge your Git workflow. Manage repos, create branches, handle pull requests, resolve conflicts, and automate common patterns. Integrates with GitHub and GitLab.",
    features: ["PR management", "Conflict resolution", "Branch strategies", "Auto-commits", "GitHub/GitLab integration"],
    category: "dev-tools",
    author: "DevFlow",
    version: "1.8.0",
    downloads: 9340,
    rating: 4.5,
    reviewCount: 201,
    price: 0,
    tags: ["git", "github", "devops"],
    screenshots: [],
    changelog: [
      { version: "1.8.0", date: "2026-02-10", changes: ["GitLab support", "Improved conflict resolution"] },
    ],
    createdAt: "2025-04-01",
    updatedAt: "2026-02-10",
  },
  {
    id: "6",
    name: "Crypto Tracker",
    slug: "crypto-tracker",
    icon: "₿",
    description: "Real-time crypto prices, portfolio tracking, and market alerts.",
    longDescription: "Stay on top of crypto markets with real-time pricing, portfolio tracking, and customizable alerts. Supports 5000+ coins via CoinGecko API with technical analysis indicators.",
    features: ["Real-time prices", "Portfolio tracking", "Price alerts", "Technical analysis", "5000+ coins"],
    category: "finance",
    author: "CryptoNerd",
    version: "1.3.0",
    downloads: 4560,
    rating: 4.4,
    reviewCount: 98,
    price: 2.99,
    tags: ["crypto", "trading", "portfolio"],
    screenshots: [],
    changelog: [
      { version: "1.3.0", date: "2026-02-18", changes: ["Added DeFi protocol tracking"] },
    ],
    createdAt: "2025-09-01",
    updatedAt: "2026-02-18",
  },
  {
    id: "7",
    name: "Docker Manager",
    slug: "docker-manager",
    icon: "🐳",
    description: "Manage Docker containers, images, and compose stacks effortlessly.",
    longDescription: "Full Docker management from your agent. List, start, stop, and inspect containers. Manage images, networks, and volumes. Deploy and manage Docker Compose stacks.",
    features: ["Container management", "Image management", "Compose support", "Log streaming", "Resource monitoring"],
    category: "dev-tools",
    author: "ContainerOps",
    version: "2.2.0",
    downloads: 7120,
    rating: 4.6,
    reviewCount: 167,
    price: 0,
    tags: ["docker", "containers", "devops"],
    screenshots: [],
    changelog: [
      { version: "2.2.0", date: "2026-02-22", changes: ["Added compose v2 support"] },
    ],
    createdAt: "2025-07-15",
    updatedAt: "2026-02-22",
    featured: true,
  },
  {
    id: "8",
    name: "Security Hardening",
    slug: "security-hardening",
    icon: "🛡️",
    description: "Automated security audits, firewall config, and vulnerability scanning.",
    longDescription: "Keep your systems secure with automated hardening checks. Scans for common vulnerabilities, configures firewalls, manages SSH keys, and monitors for suspicious activity.",
    features: ["Security audits", "Firewall management", "SSH hardening", "Vulnerability scanning", "Compliance checks"],
    category: "security",
    author: "SecureOps",
    version: "1.6.0",
    downloads: 5430,
    rating: 4.8,
    reviewCount: 143,
    price: 9.99,
    tags: ["security", "audit", "firewall"],
    screenshots: [],
    changelog: [
      { version: "1.6.0", date: "2026-02-12", changes: ["Added CIS benchmark checks"] },
    ],
    createdAt: "2025-06-20",
    updatedAt: "2026-02-12",
    trending: true,
  },
  {
    id: "9",
    name: "Content Engine",
    slug: "content-engine",
    icon: "✍️",
    description: "Full-stack content pipeline from research to publication.",
    longDescription: "End-to-end content creation. Research topics, analyze competitors, generate SEO-optimized articles, and publish to WordPress/Ghost/Notion. Includes social media promotion post generation.",
    features: ["SEO optimization", "Competitor analysis", "Multi-platform publish", "Social promotion", "Content calendar"],
    category: "productivity",
    author: "ContentAI",
    version: "2.4.0",
    downloads: 11200,
    rating: 4.7,
    reviewCount: 289,
    price: 7.99,
    tags: ["content", "seo", "blogging"],
    screenshots: [],
    changelog: [
      { version: "2.4.0", date: "2026-02-24", changes: ["Added Ghost CMS integration", "Improved SEO scoring"] },
    ],
    createdAt: "2025-04-10",
    updatedAt: "2026-02-24",
    featured: true,
  },
  {
    id: "10",
    name: "Home Assistant Bridge",
    slug: "home-assistant",
    icon: "🏠",
    description: "Control smart home devices — lights, thermostats, locks, and more.",
    longDescription: "Bridge your agent to Home Assistant for complete smart home control. Manage lights, thermostats, locks, cameras, and automations through natural language commands.",
    features: ["Device control", "Scene management", "Automation triggers", "Energy monitoring", "Camera snapshots"],
    category: "productivity",
    author: "SmartHome.dev",
    version: "1.2.0",
    downloads: 3890,
    rating: 4.3,
    reviewCount: 76,
    price: 0,
    tags: ["smart-home", "iot", "automation"],
    screenshots: [],
    changelog: [
      { version: "1.2.0", date: "2026-02-05", changes: ["Added energy monitoring"] },
    ],
    createdAt: "2025-10-01",
    updatedAt: "2026-02-05",
  },
  {
    id: "11",
    name: "Language Tutor",
    slug: "language-tutor",
    icon: "🌍",
    description: "Learn any language with AI-powered conversations and drills.",
    longDescription: "Interactive language learning through conversation, vocabulary drills, grammar lessons, and flashcards. Supports 100+ languages with adaptive difficulty and progress tracking.",
    features: ["100+ languages", "Conversation practice", "Flashcard drills", "Grammar lessons", "Progress tracking"],
    category: "entertainment",
    author: "LinguaAI",
    version: "1.4.0",
    downloads: 6210,
    rating: 4.6,
    reviewCount: 198,
    price: 3.99,
    tags: ["language", "learning", "education"],
    screenshots: [],
    changelog: [
      { version: "1.4.0", date: "2026-02-08", changes: ["Added speech recognition practice"] },
    ],
    createdAt: "2025-07-01",
    updatedAt: "2026-02-08",
  },
  {
    id: "12",
    name: "Backup Manager",
    slug: "backup-manager",
    icon: "💾",
    description: "Automated backups for files, databases, and configurations.",
    longDescription: "Never lose data again. Automated backup scheduling for files, databases (PostgreSQL, MySQL, MongoDB), and system configs. Supports local, network, and cloud storage destinations.",
    features: ["Scheduled backups", "Database support", "Cloud storage", "Incremental backups", "Restore wizard"],
    category: "security",
    author: "DataSafe",
    version: "1.1.0",
    downloads: 4120,
    rating: 4.5,
    reviewCount: 89,
    price: 0,
    tags: ["backup", "database", "storage"],
    screenshots: [],
    changelog: [
      { version: "1.1.0", date: "2026-01-28", changes: ["Added S3-compatible storage support"] },
    ],
    createdAt: "2025-11-01",
    updatedAt: "2026-01-28",
  },
  {
    id: "13",
    name: "Stock Analyzer",
    slug: "stock-analyzer",
    icon: "📈",
    description: "Real-time stock quotes, analysis, and portfolio tracking.",
    longDescription: "Comprehensive stock market analysis. Real-time quotes, technical indicators, fundamental analysis, and portfolio tracking. Supports US and international markets.",
    features: ["Real-time quotes", "Technical analysis", "Fundamental data", "Portfolio tracking", "Market news"],
    category: "finance",
    author: "FinanceBot",
    version: "1.7.0",
    downloads: 5670,
    rating: 4.4,
    reviewCount: 134,
    price: 4.99,
    tags: ["stocks", "investing", "analysis"],
    screenshots: [],
    changelog: [
      { version: "1.7.0", date: "2026-02-14", changes: ["Added international market support"] },
    ],
    createdAt: "2025-05-15",
    updatedAt: "2026-02-14",
  },
  {
    id: "14",
    name: "Postiz Social Scheduler",
    slug: "postiz-scheduler",
    icon: "📅",
    description: "Schedule posts to 28+ social platforms from one place.",
    longDescription: "Post to X, LinkedIn, Instagram, Facebook, TikTok, Reddit, YouTube, and 20+ more platforms. Schedule content, manage calendars, and track engagement across all channels.",
    features: ["28+ platforms", "Content calendar", "Bulk scheduling", "Analytics", "Team collaboration"],
    category: "social",
    author: "Postiz",
    version: "2.0.0",
    downloads: 8900,
    rating: 4.7,
    reviewCount: 267,
    price: 5.99,
    tags: ["social-media", "scheduling", "marketing"],
    screenshots: [],
    changelog: [
      { version: "2.0.0", date: "2026-02-26", changes: ["Added Threads and Bluesky support"] },
    ],
    createdAt: "2025-08-20",
    updatedAt: "2026-02-26",
    featured: true,
    trending: true,
  },
  {
    id: "15",
    name: "WireGuard VPN",
    slug: "wireguard-vpn",
    icon: "🔐",
    description: "Set up a personal VPN server — access your network from anywhere.",
    longDescription: "Deploy a WireGuard VPN server on any machine. Generate client configs, manage peers, and securely access your home network from anywhere in the world.",
    features: ["One-click setup", "Peer management", "QR code configs", "Traffic monitoring", "Multi-platform clients"],
    category: "security",
    author: "NetSecure",
    version: "1.0.3",
    downloads: 3240,
    rating: 4.5,
    reviewCount: 67,
    price: 0,
    tags: ["vpn", "wireguard", "networking"],
    screenshots: [],
    changelog: [
      { version: "1.0.3", date: "2026-02-01", changes: ["Fixed IPv6 support"] },
    ],
    createdAt: "2025-12-01",
    updatedAt: "2026-02-01",
  },
];

export const SAMPLE_REVIEWS: Record<string, SkillReview[]> = {
  "1": [
    { id: "r1", userId: "u1", userName: "Alex M.", rating: 5, comment: "Best weather skill out there. Accurate and fast.", createdAt: "2026-02-10" },
    { id: "r2", userId: "u2", userName: "Sarah K.", rating: 4, comment: "Great accuracy, wish it had radar maps.", createdAt: "2026-01-28" },
  ],
  "3": [
    { id: "r3", userId: "u3", userName: "Jake T.", rating: 5, comment: "My engagement went up 300% after using this. Insane.", createdAt: "2026-02-20" },
  ],
};

export const SAMPLE_INSTALLED: InstalledSkill[] = [
  {
    skillId: "1",
    skill: SAMPLE_SKILLS[0],
    agentId: "agent-1",
    agentName: "Jarvis",
    installedAt: "2026-01-15",
    enabled: true,
    installedVersion: "2.0.0",
    updateAvailable: "2.1.0",
  },
  {
    skillId: "4",
    skill: SAMPLE_SKILLS[3],
    agentId: "agent-1",
    agentName: "Jarvis",
    installedAt: "2026-02-01",
    enabled: true,
    installedVersion: "2.0.0",
  },
  {
    skillId: "5",
    skill: SAMPLE_SKILLS[4],
    agentId: "agent-2",
    agentName: "CodeBot",
    installedAt: "2026-02-10",
    enabled: false,
    installedVersion: "1.7.0",
    updateAvailable: "1.8.0",
  },
];
