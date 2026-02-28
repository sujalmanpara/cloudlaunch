/**
 * Application constants for CloudLaunch.
 */

/** Pricing plans */
export const PLANS = [
  { id: 'free', name: 'Free', price: 0, servers: 1, channels: 1, skills: 3, support: 'community' },
  { id: 'starter', name: 'Starter', price: 9, servers: 2, channels: 3, skills: 10, support: 'email' },
  { id: 'pro', name: 'Pro', price: 29, servers: 5, channels: 10, skills: 50, support: 'priority' },
  { id: 'business', name: 'Business', price: 79, servers: 20, channels: 50, skills: -1, support: 'dedicated' },
  { id: 'enterprise', name: 'Enterprise', price: -1, servers: -1, channels: -1, skills: -1, support: '24/7' },
] as const;

/** Plan limits (-1 = unlimited) */
export const PLAN_LIMITS: Record<string, { servers: number; channels: number; skills: number; teamMembers: number; backupRetentionDays: number }> = {
  free: { servers: 1, channels: 1, skills: 3, teamMembers: 1, backupRetentionDays: 1 },
  starter: { servers: 2, channels: 3, skills: 10, teamMembers: 3, backupRetentionDays: 7 },
  pro: { servers: 5, channels: 10, skills: 50, teamMembers: 10, backupRetentionDays: 30 },
  business: { servers: 20, channels: 50, skills: -1, teamMembers: 50, backupRetentionDays: 90 },
  enterprise: { servers: -1, channels: -1, skills: -1, teamMembers: -1, backupRetentionDays: 365 },
};

/** VPS providers */
export const VPS_PROVIDERS = [
  { id: 'hetzner', name: 'Hetzner', logo: '/providers/hetzner.svg' },
  { id: 'digitalocean', name: 'DigitalOcean', logo: '/providers/do.svg' },
  { id: 'linode', name: 'Linode', logo: '/providers/linode.svg' },
  { id: 'vultr', name: 'Vultr', logo: '/providers/vultr.svg' },
  { id: 'aws', name: 'AWS Lightsail', logo: '/providers/aws.svg' },
] as const;

/** Supported channels */
export const CHANNELS = [
  { id: 'telegram', name: 'Telegram', icon: 'MessageCircle' },
  { id: 'discord', name: 'Discord', icon: 'Gamepad2' },
  { id: 'whatsapp', name: 'WhatsApp', icon: 'Phone' },
  { id: 'slack', name: 'Slack', icon: 'Hash' },
  { id: 'web', name: 'Web Widget', icon: 'Globe' },
] as const;

/** Server regions */
export const REGIONS = [
  { id: 'us-east', name: 'US East', location: 'Virginia', flag: '🇺🇸' },
  { id: 'us-west', name: 'US West', location: 'Oregon', flag: '🇺🇸' },
  { id: 'eu-central', name: 'EU Central', location: 'Frankfurt', flag: '🇩🇪' },
  { id: 'eu-west', name: 'EU West', location: 'Amsterdam', flag: '🇳🇱' },
  { id: 'ap-south', name: 'Asia Pacific', location: 'Mumbai', flag: '🇮🇳' },
  { id: 'ap-southeast', name: 'Southeast Asia', location: 'Singapore', flag: '🇸🇬' },
] as const;

/** Available OpenClaw versions */
export const OPENCLAW_VERSIONS = [
  { version: '2.4.0', label: 'v2.4.0 (Latest)', latest: true },
  { version: '2.3.2', label: 'v2.3.2', latest: false },
  { version: '2.3.1', label: 'v2.3.1', latest: false },
  { version: '2.2.0', label: 'v2.2.0', latest: false },
] as const;
