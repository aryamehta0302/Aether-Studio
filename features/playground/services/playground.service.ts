import { playgroundSessionRepository, type CreatePlaygroundSessionInput } from '../repositories/playground-session.repository';
import { playgroundExecutionService } from './playground.execution.service';
import { playgroundConversationService } from './playground.conversation.service';

export class PlaygroundService {
  async createSession(data: CreatePlaygroundSessionInput) {
    const session = await playgroundSessionRepository.create(data);
    return session;
  }

  async runChatExecution(sessionId: string, userMessage: string, provider: string, model: string) {
    // 1. Add User Message
    await playgroundConversationService.addMessage(sessionId, 'USER', userMessage);

    // 2. Fetch full conversation
    const messages = await playgroundConversationService.getConversation(sessionId);
    
    // 3. Execute
    const { execution, result } = await playgroundExecutionService.execute(
      sessionId,
      provider,
      model,
      messages.map(m => ({ role: m.role, content: m.content }))
    );

    // 4. Attach AI Response
    await playgroundConversationService.addMessage(sessionId, 'ASSISTANT', result.content, execution.id);

    return execution;
  }
}

export const playgroundService = new PlaygroundService();
