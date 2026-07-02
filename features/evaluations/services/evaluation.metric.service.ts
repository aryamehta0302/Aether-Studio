import { metricRepository } from '../repositories/metric.repository';

export class EvaluationMetricService {
  async listMetrics(workspaceId: string) {
    return metricRepository.listAll(workspaceId);
  }
}

export const evaluationMetricService = new EvaluationMetricService();
