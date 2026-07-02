import { conversationRepository } from '../repositories/conversation.repository';

export class ConversationReplayService {
  async getReplayContext(conversationId: string) {
    return conversationRepository.findById(conversationId);
  }
}

export const conversationReplayService = new ConversationReplayService();
