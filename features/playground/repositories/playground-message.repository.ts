import { PrismaClient, Prisma, type PlaygroundMessage } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePlaygroundMessageInput = Prisma.PlaygroundMessageUncheckedCreateInput;

export class PlaygroundMessageRepository {
  async create(data: CreatePlaygroundMessageInput): Promise<PlaygroundMessage> {
    return prisma.playgroundMessage.create({ data });
  }

  async listBySession(sessionId: string): Promise<PlaygroundMessage[]> {
    return prisma.playgroundMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' }
    });
  }
}

export const playgroundMessageRepository = new PlaygroundMessageRepository();
