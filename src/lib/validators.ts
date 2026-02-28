/**
 * Zod validation schemas for all CloudLaunch forms.
 */
import { z } from 'zod';

/** Login form */
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});
export type LoginValues = z.infer<typeof loginSchema>;

/** Signup form */
export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});
export type SignupValues = z.infer<typeof signupSchema>;

/** Deploy wizard form */
export const deploySchema = z.object({
  planId: z.string().min(1, 'Select a plan'),
  providerId: z.string().min(1, 'Select a provider'),
  regionId: z.string().min(1, 'Select a region'),
  serverName: z.string().min(1, 'Server name is required').max(50).regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers, and hyphens only'),
  openclawVersion: z.string().min(1, 'Select a version'),
  channels: z.array(z.string()).optional(),
});
export type DeployValues = z.infer<typeof deploySchema>;

/** Server settings form */
export const serverSchema = z.object({
  name: z.string().min(1).max(50).regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers, and hyphens only'),
  openclawVersion: z.string().min(1),
  autoUpdate: z.boolean().optional(),
  autoBackup: z.boolean().optional(),
});
export type ServerValues = z.infer<typeof serverSchema>;

/** Channel connection form */
export const channelSchema = z.object({
  type: z.enum(['telegram', 'discord', 'whatsapp', 'slack', 'web']),
  botToken: z.string().min(1, 'Bot token is required').optional(),
  webhookUrl: z.string().url('Must be a valid URL').optional(),
  apiKey: z.string().optional(),
});
export type ChannelValues = z.infer<typeof channelSchema>;

/** API key creation form */
export const apiKeySchema = z.object({
  name: z.string().min(1, 'Name is required').max(50),
  permissions: z.array(z.enum(['read', 'write', 'admin'])).min(1, 'Select at least one permission'),
  expiresIn: z.enum(['30d', '90d', '1y', 'never']).optional(),
});
export type ApiKeyValues = z.infer<typeof apiKeySchema>;

/** Profile settings form */
export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  avatar: z.string().url().optional().or(z.literal('')),
  timezone: z.string().optional(),
  notifications: z.object({
    email: z.boolean(),
    push: z.boolean(),
    agentAlerts: z.boolean(),
  }).optional(),
});
export type ProfileValues = z.infer<typeof profileSchema>;
