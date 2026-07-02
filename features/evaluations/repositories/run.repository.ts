import { PrismaClient, Prisma, type EvaluationRun } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateRunInput = Prisma.EvaluationRunUncheckedCreateInput;
export type UpdateRunInput = Prisma.EvaluationRunUncheckedUpdateInput;

export class RunRepository {
  async create(data: CreateRunInput): Promise<EvaluationRun> {
    return prisma.evaluationRun.create({ data });
  }

  async update(id: string, data: UpdateRunInput): Promise<EvaluationRun> {
    return prisma.evaluationRun.update({
      where: { id },
      data
    });
  }

  async listByEvaluation(evaluationId: string): Promise<EvaluationRun[]> {
    return prisma.evaluationRun.findMany({
      where: { evaluationId },
      orderBy: { createdAt: 'desc' }
    });
  }
}

export const runRepository = new RunRepository();
