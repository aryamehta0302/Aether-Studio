export class PlaygroundCompareService {
  /**
   * Placeholder for future multi-model comparison.
   * This prepares the architecture to run the same prompt + variables across multiple endpoints.
   */
  async compareExecutions(baseExecutionId: string, targetExecutionIds: string[]) {
    // future integration
    return { status: 'pending' };
  }
}

export const playgroundCompareService = new PlaygroundCompareService();
