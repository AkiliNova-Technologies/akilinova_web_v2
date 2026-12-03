import { LRUCache } from "lru-cache";

export interface RateLimiterOptions {
  interval: number; // Time window duration in milliseconds
  uniqueTokenPerInterval: number; // Max unique IPs to track simultaneously
}

export function rateLimiter(options: RateLimiterOptions) {
  // Keeps track of the last X unique IPs to prevent server memory bloat
  const tokenCache = new LRUCache<string, number[]>({
    max: options.uniqueTokenPerInterval,
    ttl: options.interval,
  });

  return {
    /**
     * Checks if an IP has exceeded its request limit
     * @param limit Maximum number of requests allowed per interval
     * @param token The identifier (usually the client IP address)
     */
    check: (limit: number, token: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const now = new Date().getTime();
        const tokenCount = tokenCache.get(token) || [];
        
        // Filter out timestamps that fall outside the current time window
        const validTimestamps = tokenCount.filter(
          (timestamp) => now - timestamp < options.interval
        );

        if (validTimestamps.length >= limit) {
          // Over quota limit
          return reject(new Error("Rate limit exceeded"));
        }

        // Add the current request timestamp and update cache
        validTimestamps.push(now);
        tokenCache.set(token, validTimestamps);
        return resolve();
      });
    },
  };
}

// Instance optimized specifically for protecting Google Analytics pipelines
// Tracks up to 500 unique concurrent users over a rolling 60-second window
export const analyticsLimiter = rateLimiter({
  interval: 60 * 1000, // 60 seconds
  uniqueTokenPerInterval: 500,
});