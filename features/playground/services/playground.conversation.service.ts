import { playgroundMessageRepository } from '../repositories/playground-message.repository';
import type { PlaygroundMessageRole } from '@prisma/client';

export class PlaygroundConversationService {
  async addMessage(sessionId: string, role: PlaygroundMessageRole, content: string, executionId?: string) {
    return playgroundMessageRepository.create({
      sessionId,
      role,
      content,
      executionId
    });
  }

  async getConversation(sessionId: string) {
    return playgroundMessageRepository.listBySession(sessionId);
  }
}

export const playgroundConversationService = new PlaygroundConversationService();
