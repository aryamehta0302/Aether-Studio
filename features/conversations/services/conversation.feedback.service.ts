import { feedbackRepository, type CreateFeedbackInput } from '../repositories/feedback.repository';

export class ConversationFeedbackService {
  async submitFeedback(data: CreateFeedbackInput) {
    return feedbackRepository.create(data);
  }
}

export const conversationFeedbackService = new ConversationFeedbackService();
