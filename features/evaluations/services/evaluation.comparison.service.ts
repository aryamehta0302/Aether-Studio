export class EvaluationComparisonService {
  async compareRuns(baseRunId: string, targetRunId: string) {
    // Architecture hook for side-by-side run analytics
    return { status: 'not-implemented' };
  }
}

export const evaluationComparisonService = new EvaluationComparisonService();
