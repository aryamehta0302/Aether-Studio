import { evaluationRepository, type CreateEvaluationInput } from '../repositories/evaluation.repository';

export class EvaluationService {
  async createEvaluation(data: CreateEvaluationInput) {
    return evaluationRepository.create(data);
  }
}

export const evaluationService = new EvaluationService();
