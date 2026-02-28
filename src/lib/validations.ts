import { z } from "zod";

// Agent schemas
export const createAgentSchema = z.object({
  name: z.string().min(1).max(100),
  vpsProvider: z.enum(["hetzner", "digitalocean", "vultr", "ovh"]),
  vpsHost: z.string().min(1),
  vpsUser: z.string().default("root"),
  vpsPort: z.number().int().default(22),
  sshKeyId: z.string().optional(),
  region: z.string().min(1),
  openclawVersion: z.string().default("latest"),
  envVars: z.record(z.string()).optional(),
  channels: z.array(z.enum(["telegram", "whatsapp", "discord"])).optional(),
});

export const updateAgentSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  openclawVersion: z.string().optional(),
  envVars: z.record(z.string()).optional(),
  channels: z.array(z.enum(["telegram", "whatsapp", "discord"])).optional(),
  customDomain: z.string().optional(),
});

export const deployAgentSchema = z.object({
  version: z.string().default("latest"),
  force: z.boolean().default(false),
});

// Billing schemas
export const subscribePlanSchema = z.object({
  planId: z.enum(["starter", "pro", "team"]),
  successUrl: z.string().url(),
  cancelUrl: z.string().url(),
});

export const createPortalSessionSchema = z.object({
  returnUrl: z.string().url(),
});

// API Key schemas
export const createApiKeySchema = z.object({
  name: z.string().min(1).max(100),
  expiresAt: z.string().datetime().optional(),
});

// Affiliate schemas
export const registerAffiliateSchema = z.object({
  code: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_-]+$/),
  paypalEmail: z.string().email().optional(),
});

export const trackAffiliateSchema = z.object({
  ref: z.string().min(1),
});

// Logs query schema
export const logsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  level: z.enum(["info", "warn", "error", "debug"]).optional(),
  since: z.string().datetime().optional(),
});

// Metrics query schema
export const metricsQuerySchema = z.object({
  period: z.enum(["1h", "6h", "24h", "7d", "30d"]).default("24h"),
});

export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type UpdateAgentInput = z.infer<typeof updateAgentSchema>;
export type DeployAgentInput = z.infer<typeof deployAgentSchema>;
export type SubscribePlanInput = z.infer<typeof subscribePlanSchema>;
export type CreateApiKeyInput = z.infer<typeof createApiKeySchema>;
export type RegisterAffiliateInput = z.infer<typeof registerAffiliateSchema>;
