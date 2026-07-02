import { MockOverviewRepository } from '../repositories/mock/overview.repository';
import { analyticsQueryService } from '@/features/analytics/services/analytics.query.service';

const repository = new MockOverviewRepository();

export const overviewService = {
  getWorkspaceSummary: async (workspaceId: string) => {
    // We get the mocked data first
    const summary = await repository.getSummary(workspaceId);
    
    try {
      const metrics: any = await analyticsQueryService.executeQuery(workspaceId, 'overview', { target: 'all' });

      // The AnalyticsQueryService will return pre-aggregated data.
      // Since it's a mock pipeline right now, we will map standard 0-values or mock counts.
      
      summary.metrics.assistants = {
        label: 'Active Assistants',
        value: metrics.assistantsCount || 0,
        trend: 'flat',
        trendValue: '0 recently updated',
        tone: 'default'
      };

      summary.metrics.knowledge = {
        label: 'Knowledge Assets',
        value: metrics.knowledgeCount || 0,
        trend: 'flat',
        trendValue: '0 sources synced',
        tone: 'default'
      };

      summary.metrics.prompts = {
        label: 'Prompt Versions',
        value: metrics.promptsCount || 0,
        trend: 'flat',
        trendValue: '0 published',
        tone: 'default'
      };

      summary.metrics.playgroundSessions = {
        label: 'Playground Sessions',
        value: metrics.playgroundCount || 0,
        trend: 'flat',
        trendValue: 'Recent tests',
        tone: 'default'
      };

      summary.metrics.evaluations = {
        label: 'Evaluation Suites',
        value: metrics.evaluationsCount || 0,
        trend: 'flat',
        trendValue: '0 datasets',
        tone: 'default'
      };
      
      summary.metrics.conversations = {
        label: 'Monitored Traces',
        value: metrics.conversationsCount || 0,
        trend: 'flat',
        trendValue: 'Recent execution replays',
        tone: 'default'
      };

      summary.metrics.reviews = {
        label: 'Pending Reviews',
        value: metrics.reviewsCount || 0,
        trend: 'flat',
        trendValue: 'Inbox zero',
        tone: 'default'
      };

      summary.metrics.releases = {
        label: 'Active Deployments',
        value: metrics.releasesCount || 0,
        trend: 'flat',
        trendValue: 'All systems operational',
        tone: 'default'
      };
    } catch (error) {
      // If DB is not ready or fails, fallback to mocked safely
      console.error("Failed to fetch live data for overview:", error);
    }
    
    return summary;
  }
};
