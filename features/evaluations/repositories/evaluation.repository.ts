import { PrismaClient, Prisma, type Evaluation } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateEvaluationInput = Prisma.EvaluationUncheckedCreateInput;

export class EvaluationRepository {
  async create(data: CreateEvaluationInput): Promise<Evaluation> {
    return prisma.evaluation.create({ data });
  }

  async findById(id: string): Promise<Evaluation | null> {
    return prisma.evaluation.findUnique({
      where: { id }
    });
  }

  async listAll(workspaceId: string): Promise<Evaluation[]> {
    return prisma.evaluation.findMany({
      where: { 
        workspaceId,
        deletedAt: null
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}

export const evaluationRepository = new EvaluationRepository();
