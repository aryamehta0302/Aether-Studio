import { runRepository } from '../repositories/run.repository';

export class EvaluationRunnerService {
  async startRun(evaluationId: string) {
    // Orchestration logic to spin up a queue/worker job for large datasets
    return runRepository.create({
      evaluationId,
      status: 'QUEUED'
    });
  }
}

export const evaluationRunnerService = new EvaluationRunnerService();
