import { playgroundExecutionRepository } from '../repositories/playground-execution.repository';
import { playgroundProviderRegistry } from '../providers';

export class PlaygroundExecutionService {
  async execute(sessionId: string, modelProvider: string, model: string, messages: any[]): Promise<any> {
    // 1. Create PENDING execution
    const execution = await playgroundExecutionRepository.create({
      sessionId,
      modelProvider,
      model,
      temperature: 0.7,
      maxTokens: 2048,
      status: 'RUNNING'
    });

    try {
      // 2. Call provider
      const provider = playgroundProviderRegistry.getProvider(modelProvider);
      const result = await provider.execute({
        model,
        temperature: 0.7,
        maxTokens: 2048,
        messages
      });

      // 3. Mark COMPLETED
      const completed = await playgroundExecutionRepository.update(execution.id, {
        status: 'COMPLETED',
        inputTokens: result.inputTokens,
        outputTokens: result.outputTokens,
        latencyMs: result.latencyMs,
        finishReason: result.finishReason,
        providerResponse: result.providerResponse,
        completedAt: new Date()
      });
      
      return { execution: completed, result };
    } catch (error: any) {
      // 4. Mark FAILED
      await playgroundExecutionRepository.update(execution.id, {
        status: 'FAILED',
        error: error.message || error,
        completedAt: new Date()
      });
      throw error;
    }
  }
}

export const playgroundExecutionService = new PlaygroundExecutionService();
