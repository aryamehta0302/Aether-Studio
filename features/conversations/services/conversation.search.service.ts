import { conversationRepository } from '../repositories/conversation.repository';

export class ConversationSearchService {
  async searchConversations(workspaceId: string, query: string) {
    // Architecture hook for full-text search, metadata filtering, labels
    return conversationRepository.listAll(workspaceId);
  }
}

export const conversationSearchService = new ConversationSearchService();
