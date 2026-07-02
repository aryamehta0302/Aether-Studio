import { PrismaClient, Prisma, type EvaluationResult } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateResultInput = Prisma.EvaluationResultUncheckedCreateInput;

export class ResultRepository {
  async create(data: CreateResultInput): Promise<EvaluationResult> {
    return prisma.evaluationResult.create({ data });
  }

  async listByRun(runId: string): Promise<EvaluationResult[]> {
    return prisma.evaluationResult.findMany({
      where: { runId },
      orderBy: { createdAt: 'asc' }
    });
  }
}

export const resultRepository = new ResultRepository();
