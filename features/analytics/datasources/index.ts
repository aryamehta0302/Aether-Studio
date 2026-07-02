export interface DatasourceRegistration {
  id: string;
  name: string;
  domain: string;
  supportedMetrics: string[];
}

export class DatasourceRegistry {
  private sources = new Map<string, DatasourceRegistration>();

  register(source: DatasourceRegistration) {
    this.sources.set(source.id, source);
  }

  list(): DatasourceRegistration[] {
    return Array.from(this.sources.values());
  }
}

export const datasourceRegistry = new DatasourceRegistry();

datasourceRegistry.register({
  id: 'conversations',
  name: 'Conversation Replays',
  domain: 'Conversations',
  supportedMetrics: ['trace_count', 'token_usage', 'cost', 'latency']
});

datasourceRegistry.register({
  id: 'evaluations',
  name: 'Evaluation Suites',
  domain: 'Evaluations',
  supportedMetrics: ['run_count', 'pass_rate']
});

datasourceRegistry.register({
  id: 'reviews',
  name: 'Governance Review Queue',
  domain: 'Reviews',
  supportedMetrics: ['pending_reviews', 'approval_rate', 'sla_breaches']
});

datasourceRegistry.register({
  id: 'releases',
  name: 'Release Center',
  domain: 'Releases',
  supportedMetrics: ['active_deployments', 'deployment_frequency', 'rollback_rate']
});
