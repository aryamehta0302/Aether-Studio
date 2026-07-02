import { PrismaClient, Prisma, type Conversation } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateConversationInput = Prisma.ConversationUncheckedCreateInput;

export class ConversationRepository {
  async create(data: CreateConversationInput): Promise<Conversation> {
    return prisma.conversation.create({ data });
  }

  async findById(id: string) {
    return prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: { orderBy: { createdAt: 'asc' } },
        traces: { orderBy: { createdAt: 'asc' } }
      }
    });
  }

  async listAll(workspaceId: string) {
    return prisma.conversation.findMany({
      where: { workspaceId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      include: {
        assistant: { select: { name: true } },
        messages: { select: { id: true } }
      }
    });
  }
}

export const conversationRepository = new ConversationRepository();
