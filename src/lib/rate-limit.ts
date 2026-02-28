/**
 * API rate limiting with Redis for CloudLaunch.
 */
import { Redis } from 'ioredis';
import { RateLimitError } from './errors';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

interface RateLimitConfig {
  /** Key prefix */
  prefix?: string;
  /** Max requests in the window */
  limit: number;
  /** Window duration in seconds */
  windowSec: number;
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * Check and consume a rate limit token.
 * Uses Redis sliding window counter.
 */
export async function checkRateLimit(identifier: string, config: RateLimitConfig): Promise<RateLimitResult> {
  const key = `${config.prefix || 'rl'}:${identifier}`;
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - config.windowSec;

  const multi = redis.multi();
  multi.zremrangebyscore(key, 0, windowStart);
  multi.zadd(key, now.toString(), `${now}:${Math.random()}`);
  multi.zcard(key);
  multi.expire(key, config.windowSec);

  const results = await multi.exec();
  const count = (results?.[2]?.[1] as number) || 0;

  return {
    allowed: count <= config.limit,
    remaining: Math.max(0, config.limit - count),
    resetAt: now + config.windowSec,
  };
}

/** Pre-configured rate limiters */
export const rateLimiters = {
  /** General API: 100 req/min */
  api: (identifier: string) => checkRateLimit(identifier, { prefix: 'rl:api', limit: 100, windowSec: 60 }),
  /** Auth endpoints: 5 req/min */
  auth: (identifier: string) => checkRateLimit(identifier, { prefix: 'rl:auth', limit: 5, windowSec: 60 }),
  /** Deploy: 3 req/min */
  deploy: (identifier: string) => checkRateLimit(identifier, { prefix: 'rl:deploy', limit: 3, windowSec: 60 }),
};

/**
 * Express/Next.js middleware-style rate limit check.
 * Throws RateLimitError if exceeded.
 */
export async function enforceRateLimit(identifier: string, config: RateLimitConfig): Promise<void> {
  const result = await checkRateLimit(identifier, config);
  if (!result.allowed) {
    throw new RateLimitError(result.resetAt - Math.floor(Date.now() / 1000));
  }
}
