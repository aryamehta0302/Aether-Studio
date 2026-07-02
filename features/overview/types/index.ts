import type { MetricValue } from '@/shared/types/metrics';

export interface ActivityEvent {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  type: 'assistant' | 'prompt' | 'evaluation' | 'deployment' | 'knowledge';
}

export interface AttentionItem {
  id: string;
  title: string;
  description: string;
  status: 'warning' | 'error' | 'idle' | 'healthy';
  actionLabel?: string;
  actionHref?: string;
}

export interface WorkspaceSummary {
  workspaceName: string;
  workspaceSlug: string;
  activeEnvironment: string;
  plan: string;
  metrics: Record<string, MetricValue>;
  recentActivity: ActivityEvent[];
  attentionItems: AttentionItem[];
}
