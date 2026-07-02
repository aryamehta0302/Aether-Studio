import { PrismaClient, Prisma, type PlaygroundVariableSet } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePlaygroundVariableSetInput = Prisma.PlaygroundVariableSetUncheckedCreateInput;
export type UpdatePlaygroundVariableSetInput = Prisma.PlaygroundVariableSetUncheckedUpdateInput;

export class PlaygroundVariableSetRepository {
  async create(data: CreatePlaygroundVariableSetInput): Promise<PlaygroundVariableSet> {
    return prisma.playgroundVariableSet.create({ data });
  }

  async update(id: string, data: UpdatePlaygroundVariableSetInput): Promise<PlaygroundVariableSet> {
    return prisma.playgroundVariableSet.update({
      where: { id },
      data
    });
  }

  async findBySession(sessionId: string): Promise<PlaygroundVariableSet | null> {
    return prisma.playgroundVariableSet.findUnique({
      where: { sessionId }
    });
  }
}

export const playgroundVariableSetRepository = new PlaygroundVariableSetRepository();
