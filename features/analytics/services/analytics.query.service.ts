import { analyticsCacheService } from './analytics.cache.service';
import { analyticsAggregationService } from './analytics.aggregation.service';

export class AnalyticsQueryService {
  async executeQuery(workspaceId: string, datasource: string, query: any) {
    const cacheKey = `analytics:${workspaceId}:${datasource}:${JSON.stringify(query)}`;
    const cached = await analyticsCacheService.get(cacheKey);
    if (cached) return cached;

    const result = await analyticsAggregationService.aggregate(datasource, query);
    await analyticsCacheService.set(cacheKey, result, 300);
    return result;
  }
}

export const analyticsQueryService = new AnalyticsQueryService();
