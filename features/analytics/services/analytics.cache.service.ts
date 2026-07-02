export class AnalyticsCacheService {
  async get<T>(key: string): Promise<T | null> {
    // Architecture hook for Redis. Bypassing natively for now.
    return null;
  }

  async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    // No-op
  }
}

export const analyticsCacheService = new AnalyticsCacheService();
