import { PrismaClient, Prisma, type ReleaseRollback } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateRollbackInput = Prisma.ReleaseRollbackUncheckedCreateInput;

export class RollbackRepository {
  async create(data: CreateRollbackInput): Promise<ReleaseRollback> {
    return prisma.releaseRollback.create({ data });
  }
}

export const rollbackRepository = new RollbackRepository();
