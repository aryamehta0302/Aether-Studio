import { PrismaClient, Prisma, type AnalyticsMetric } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateMetricInput = Prisma.AnalyticsMetricUncheckedCreateInput;

export class MetricRepository {
  async create(data: CreateMetricInput): Promise<AnalyticsMetric> {
    return prisma.analyticsMetric.create({ data });
  }
}

export const metricRepository = new MetricRepository();
