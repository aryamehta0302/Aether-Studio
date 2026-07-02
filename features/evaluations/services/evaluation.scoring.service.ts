import { evaluationRegistry } from '../evaluators';

export class EvaluationScoringService {
  async scoreResult(evaluatorId: string, input: any, expectedOutput: any, actualOutput: any) {
    const evaluator = evaluationRegistry.getEvaluator(evaluatorId);
    return evaluator.evaluate({ input, expectedOutput, actualOutput });
  }
}

export const evaluationScoringService = new EvaluationScoringService();
