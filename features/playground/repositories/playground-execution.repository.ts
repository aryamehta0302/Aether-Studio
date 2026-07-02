import { PrismaClient, Prisma, type PlaygroundExecution } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePlaygroundExecutionInput = Prisma.PlaygroundExecutionUncheckedCreateInput;
export type UpdatePlaygroundExecutionInput = Prisma.PlaygroundExecutionUncheckedUpdateInput;

export class PlaygroundExecutionRepository {
  async create(data: CreatePlaygroundExecutionInput): Promise<PlaygroundExecution> {
    return prisma.playgroundExecution.create({ data });
  }

  async findById(id: string): Promise<PlaygroundExecution | null> {
    return prisma.playgroundExecution.findUnique({
      where: { id }
    });
  }

  async update(id: string, data: UpdatePlaygroundExecutionInput): Promise<PlaygroundExecution> {
    return prisma.playgroundExecution.update({
      where: { id },
      data
    });
  }

  async listBySession(sessionId: string): Promise<PlaygroundExecution[]> {
    return prisma.playgroundExecution.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'desc' }
    });
  }
}

export const playgroundExecutionRepository = new PlaygroundExecutionRepository();
