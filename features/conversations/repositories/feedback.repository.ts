import { PrismaClient, Prisma, type ConversationFeedback } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateFeedbackInput = Prisma.ConversationFeedbackUncheckedCreateInput;

export class FeedbackRepository {
  async create(data: CreateFeedbackInput): Promise<ConversationFeedback> {
    return prisma.conversationFeedback.create({ data });
  }
}

export const feedbackRepository = new FeedbackRepository();
