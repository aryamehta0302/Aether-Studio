import { PrismaClient, Prisma, type PlaygroundSession } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePlaygroundSessionInput = Prisma.PlaygroundSessionUncheckedCreateInput;
export type UpdatePlaygroundSessionInput = Prisma.PlaygroundSessionUncheckedUpdateInput;

export class PlaygroundSessionRepository {
  async create(data: CreatePlaygroundSessionInput): Promise<PlaygroundSession> {
    return prisma.playgroundSession.create({ data });
  }

  async findById(id: string): Promise<PlaygroundSession | null> {
    return prisma.playgroundSession.findUnique({
      where: { id }
    });
  }

  async listAll(workspaceId: string): Promise<PlaygroundSession[]> {
    return prisma.playgroundSession.findMany({
      where: { 
        workspaceId,
        deletedAt: null
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async update(id: string, data: UpdatePlaygroundSessionInput): Promise<PlaygroundSession> {
    return prisma.playgroundSession.update({
      where: { id },
      data
    });
  }
}

export const playgroundSessionRepository = new PlaygroundSessionRepository();
