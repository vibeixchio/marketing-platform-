import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL!);

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export async function rateLimit(
  key: string,
  config: RateLimitConfig = { windowMs: 60000, maxRequests: 100 }
): Promise<{ success: boolean; remaining: number; resetAt: number }> {
  const now = Date.now();
  const windowStart = now - config.windowMs;
  const redisKey = `ratelimit:${key}`;

  const pipeline = redis.pipeline();
  pipeline.zremrangebyscore(redisKey, 0, windowStart);
  pipeline.zadd(redisKey, now, `${now}-${Math.random()}`);
  pipeline.zcard(redisKey);
  pipeline.expire(redisKey, Math.ceil(config.windowMs / 1000));

  const results = await pipeline.exec();
  const requestCount = (results?.[2]?.[1] as number) || 0;
  const remaining = Math.max(0, config.maxRequests - requestCount);
  const resetAt = now + config.windowMs;

  return {
    success: requestCount <= config.maxRequests,
    remaining,
    resetAt,
  };
}
