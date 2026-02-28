import type {
  User,
  Agent,
  Deployment,
  Subscription,
  ApiKey,
  Affiliate,
  AffiliateClick,
  AgentMetric,
  AuditLog,
  Plan,
  AgentStatus,
  DeploymentStatus,
  SubscriptionStatus,
  VpsProvider,
  UserRole,
  AffiliateTier,
} from "@prisma/client";
import type { DefaultSession } from "next-auth";

// ─── Re-exports ─────────────────────────────────────────────

export type {
  User,
  Agent,
  Deployment,
  Subscription,
  ApiKey,
  Affiliate,
  AffiliateClick,
  AgentMetric,
  AuditLog,
};

export {
  Plan,
  AgentStatus,
  DeploymentStatus,
  SubscriptionStatus,
  VpsProvider,
  UserRole,
  AffiliateTier,
};

// ─── NextAuth Extensions ────────────────────────────────────

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
  }
}

// ─── API Types ──────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─── Agent Types ────────────────────────────────────────────

export interface AgentWithMetrics extends Agent {
  metrics: AgentMetric[];
  deployments: Deployment[];
  _count: { deployments: number };
}

export interface CreateAgentInput {
  name: string;
  description?: string;
  provider?: VpsProvider;
  region?: string;
  channel?: string;
}

export interface DeployAgentInput {
  agentId: string;
  version: string;
  vpsHost: string;
  vpsPort?: number;
  envVars?: Record<string, string>;
}

// ─── Billing Types ──────────────────────────────────────────

export interface UserSubscription {
  plan: Plan;
  status: SubscriptionStatus;
  currentPeriodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
  agentLimit: number;
  agentCount: number;
}

export interface CheckoutSession {
  url: string;
}

// ─── Affiliate Types ────────────────────────────────────────

export interface AffiliateStats {
  code: string;
  totalClicks: number;
  conversions: number;
  earnings: number;
  paidOut: number;
  tier: AffiliateTier;
  conversionRate: number;
}

// ─── Dashboard Types ────────────────────────────────────────

export interface DashboardStats {
  totalAgents: number;
  runningAgents: number;
  totalDeployments: number;
  avgUptime: number;
}

// ─── VPS Types ──────────────────────────────────────────────

export interface VpsRegion {
  id: string;
  name: string;
  city: string;
  country: string;
  provider: VpsProvider;
}

export interface VpsServer {
  id: string;
  name: string;
  host: string;
  port: number;
  status: "active" | "inactive";
  provider: VpsProvider;
  region: string;
}
