import { PrismaClient, Prisma, type ConversationMessage } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateMessageInput = Prisma.ConversationMessageUncheckedCreateInput;

export class MessageRepository {
  async create(data: CreateMessageInput): Promise<ConversationMessage> {
    return prisma.conversationMessage.create({ data });
  }
}

export const messageRepository = new MessageRepository();
