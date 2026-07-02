export interface RateLimiter {
  checkLimit(identifier: string): Promise<{ allowed: boolean; remaining: number }>;
}

export class MemoryRateLimiter implements RateLimiter {
  private store = new Map<string, number>();

  async checkLimit(identifier: string) {
    const current = this.store.get(identifier) || 0;
    if (current > 100) return { allowed: false, remaining: 0 };
    
    this.store.set(identifier, current + 1);
    return { allowed: true, remaining: 100 - (current + 1) };
  }
}

export const rateLimiter = new MemoryRateLimiter(); // To be replaced with RedisRateLimiter
