import { PrismaClient, Prisma, type ReleaseEnvironment } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateEnvironmentInput = Prisma.ReleaseEnvironmentUncheckedCreateInput;

export class EnvironmentRepository {
  async create(data: CreateEnvironmentInput): Promise<ReleaseEnvironment> {
    return prisma.releaseEnvironment.create({ data });
  }

  async list(workspaceId: string) {
    return prisma.releaseEnvironment.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'asc' }
    });
  }
}

export const environmentRepository = new EnvironmentRepository();
