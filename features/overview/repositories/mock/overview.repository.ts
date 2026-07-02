import type { WorkspaceSummary, ActivityEvent, AttentionItem } from '../../types';

export class MockOverviewRepository {
  async getSummary(workspaceId: string): Promise<WorkspaceSummary> {
    return {
      workspaceName: 'Aether Studio',
      workspaceSlug: 'aether-studio',
      activeEnvironment: 'Production',
      plan: 'Enterprise',
      metrics: {
        assistants: { label: 'Assistants', value: 12, trend: 'up', trendValue: '2 this week', tone: 'default' },
        knowledgeSources: { label: 'Knowledge Sources', value: 34, trend: 'up', trendValue: '8 this month', tone: 'default' },
        promptVersions: { label: 'Prompt Versions', value: 142, tone: 'default' },
        evaluations: { label: 'Evaluations (30d)', value: '8.4k', trend: 'up', trendValue: '12%', tone: 'positive' },
        deployments: { label: 'Active Deployments', value: 5, tone: 'default' }
      },
      recentActivity: [
        { id: '1', title: 'Customer Support Bot v2 deployed', timestamp: '2 hours ago', type: 'deployment' },
        { id: '2', title: 'Q3 Knowledge Sync completed', timestamp: '4 hours ago', type: 'knowledge' },
        { id: '3', title: 'Evaluation suite "Toxicity" finished', description: '98% pass rate across 500 cases.', timestamp: 'Yesterday', type: 'evaluation' },
        { id: '4', title: 'Draft prompt "Sales Outreach" created', timestamp: '2 days ago', type: 'prompt' }
      ],
      attentionItems: [
        { id: 'a1', title: 'Pending Reviews', description: '3 prompt versions require approval before deployment.', status: 'warning', actionLabel: 'Review', actionHref: '/review-queue' },
        { id: 'a2', title: 'Failed Evaluations', description: 'Assistant "HR Bot" failed compliance evaluation.', status: 'error', actionLabel: 'View details', actionHref: '/evaluations' },
        { id: 'a3', title: 'Knowledge Sync', description: 'Zendesk integration sync has been failing for 2 days.', status: 'error', actionLabel: 'Check sync', actionHref: '/knowledge' }
      ]
    };
  }
}
