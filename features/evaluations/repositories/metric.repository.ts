import { PrismaClient, Prisma, type EvaluationMetric } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateMetricInput = Prisma.EvaluationMetricUncheckedCreateInput;

export class MetricRepository {
  async create(data: CreateMetricInput): Promise<EvaluationMetric> {
    return prisma.evaluationMetric.create({ data });
  }

  async listAll(workspaceId: string): Promise<EvaluationMetric[]> {
    return prisma.evaluationMetric.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' }
    });
  }
}

export const metricRepository = new MetricRepository();
