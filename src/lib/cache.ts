/**
 * Redis caching helpers for CloudLaunch.
 */
import { Redis } from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

/** Default TTLs in seconds */
export const TTL = {
  SHORT: 60,         // 1 min
  MEDIUM: 300,       // 5 min
  LONG: 3600,        // 1 hour
  DAY: 86400,        // 24 hours
  WEEK: 604800,      // 7 days
} as const;

/**
 * Get a cached value. Returns null if not found.
 */
export async function cacheGet<T>(key: string): Promise<T | null> {
  const raw = await redis.get(`cache:${key}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/**
 * Set a cached value with TTL.
 */
export async function cacheSet<T>(key: string, value: T, ttlSec: number = TTL.MEDIUM): Promise<void> {
  await redis.set(`cache:${key}`, JSON.stringify(value), 'EX', ttlSec);
}

/**
 * Invalidate a single cache key.
 */
export async function cacheInvalidate(key: string): Promise<void> {
  await redis.del(`cache:${key}`);
}

/**
 * Invalidate all keys matching a pattern (e.g., "servers:*").
 */
export async function cacheInvalidatePattern(pattern: string): Promise<void> {
  const keys = await redis.keys(`cache:${pattern}`);
  if (keys.length > 0) {
    await redis.del(...keys);
  }
}

/**
 * Get-or-set: return cached value or compute and cache it.
 */
export async function cacheGetOrSet<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlSec: number = TTL.MEDIUM
): Promise<T> {
  const cached = await cacheGet<T>(key);
  if (cached !== null) return cached;
  const fresh = await fetcher();
  await cacheSet(key, fresh, ttlSec);
  return fresh;
}
